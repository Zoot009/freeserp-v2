"use client";

import { useRef, useState } from "react";
import { BACKEND_URL, COLORS } from "@/components/site/constants";
import { useAppUrl } from "@/lib/useAppUrl";
import { POPULAR_LOCATIONS, OTHER_LOCATIONS, flagFor, countryName } from "@/components/site/locations";
import { LockIcon, GoogleLogo, MapPinIcon } from "@/components/site/icons";
import { pushDataLayer } from "@/lib/gtm";
import { track } from "@/lib/analytics";
import { trackLanding } from "@/components/landing/track";
import { TrackKeyword } from "./TrackKeyword";
import { CheckerReport, SampleReport, featureLabels, type ReportFeatures } from "./CheckerReport";
import { COUNTRY_COUNT, GUEST_CHECKS_PER_DAY } from "./data";
import { RankResult } from "@/components/website-ranking-checker/RankResult";
import { isCity, localIntent } from "./localIntent";
import { getTurnstileToken, turnstileHeaders } from "@/lib/turnstile";
import { useVisitorCountry } from "@/lib/landing/useVisitorCountry";

type Device = "desktop" | "mobile";

/** A URL → "domain › path › bits" breadcrumb, like Google's result URL line. */
function breadcrumb(url: string): string {
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    const host = u.hostname.replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean);
    return [host, ...segs].join(" › ");
  } catch {
    return url;
  }
}

/** The form's visible text. Strings only: it is passed from server components. */
export interface SerpFormLabels {
  website: string;
  websitePlaceholder: string;
  keyword: string;
  keywordPlaceholder: string;
  keywordHint: string;
  keywordIsUrl: string;
  websiteRequired: string;
  keywordRequired: string;
  country: string;
  device: string;
  desktop: string;
  mobile: string;
  checking: string;
  /** "{keyword}" is replaced with the keyword being checked. */
  sitTight: string;
}

/** /rank-tracker's result and state text (variant "tracker"), translated per page. "{n}" / "{when}" are filled in. */
export interface TrackerResultText {
  /** BCP 47 locale for times ("en", "es", "pt"). */
  locale: string;
  position: string;
  rankingUrl: string;
  noMatch: string;
  checked: string;
  save: string;
  trialTerms: string;
  another: string;
  troubleshoot: string;
  limit: string;
  resets: string;
  limitNext: string;
  error: string;
  retry: string;
}

export const FORM_LABELS_EN: SerpFormLabels = {
  website: "Your website",
  websitePlaceholder: "e.g. example.com",
  keyword: "Keyword",
  keywordPlaceholder: "e.g. dentist in Mumbai",
  keywordHint: "What your customers type into Google to find you.",
  keywordIsUrl: "That's a website. Put it under Your website, and here type what people search for, e.g. “dentist in Mumbai”.",
  websiteRequired: "Enter your website, e.g. example.com.",
  keywordRequired: "Enter a keyword to check, e.g. “dentist in Mumbai”.",
  country: "Country",
  device: "Device",
  desktop: "Desktop",
  mobile: "Mobile",
  checking: "Checking…",
  sitTight: "Sit tight — checking “{keyword}”… this can take ~20–30 seconds.",
};

/**
 * A URL or bare domain ("https://x.com/a", "www.x.com", "x.co.uk") rather than a
 * keyword. Used on paste only: typed text like "next.js" would match too.
 */
export function looksLikeUrl(text: string): boolean {
  return /^(https?:\/\/\S+|www\.\S+|[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/\S*)?)$/i.test(text);
}

/** ISO timestamp → a short "scanned …" relative label. */
function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "just now";
  const secs = Math.max(0, Math.round((Date.now() - then) / 1000));
  if (secs < 45) return "just now";
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

/** Map a 0–100 keyword-difficulty score to a label + colour. */
function difficultyBadge(kd: number): { label: string; color: string } {
  if (kd <= 33) return { label: "Easy", color: COLORS.green };
  if (kd <= 66) return { label: "Medium", color: COLORS.amber };
  return { label: "Hard", color: COLORS.red };
}

// Free visitors see this many results; the rest of the top 100 is the signup unlock.
const FREE_RESULTS = 10;

// Stand-ins for positions 11+ (never fetched for anonymous checks). Only ever
// rendered blurred under the lock overlay, so their text is never read.
const LOCKED_PLACEHOLDERS: Competitor[] = [
  { position: 11, domain: "competitor-one.com", url: "https://competitor-one.com/guide", title: "The complete guide everyone links to", snippet: "" },
  { position: 12, domain: "local-leader.com", url: "https://local-leader.com/services", title: "Trusted local experts near you", snippet: "" },
  { position: 13, domain: "rising-site.co", url: "https://rising-site.co/blog/top-picks", title: "Our top picks, updated this month", snippet: "" },
];

// Shown as "People also check" when the SERP returned no related searches.
const FALLBACK_RELATED = ["free rank tracker", "serp checker api", "google position checker", "keyword rank tool"];

type Competitor = {
  position: number;
  domain: string;
  url: string;
  title: string;
  snippet: string;
};

type CheckResult = {
  position: number | null;
  competitors: Competitor[];
  difficulty: number | null;
  topDomain: string | null;
  resultsScanned: number;
  country: string;
  device: Device;
  checkedAt: string;
  relatedSearches: string[];
  /** Detected SERP features (checker variant); null when the response carried none. */
  features: ReportFeatures;
  /** The URL that ranks for the domain, when it ranks. */
  rankingUrl?: string | null;
};

/** The anonymous allowance as the server reports it (RateLimit header, draft-7). */
type Quota = { limit: number; remaining: number; resetSecs: number };

function readQuota(res: Response): Quota | null {
  const h = res.headers.get("RateLimit");
  if (!h) return null;
  const num = (k: string) => Number(new RegExp(`${k}=(\\d+)`).exec(h)?.[1]);
  const q = { limit: num("limit"), remaining: num("remaining"), resetSecs: num("reset") };
  return Number.isFinite(q.limit) && Number.isFinite(q.remaining) ? q : null;
}

function resetIn(secs: number): string {
  if (!Number.isFinite(secs) || secs <= 0) return "soon";
  if (secs < 3600) return `in about ${Math.max(1, Math.round(secs / 60))} minutes`;
  const h = Math.round(secs / 3600);
  return `in about ${h} hour${h === 1 ? "" : "s"}`;
}

type Phase =
  | { kind: "idle" }
  | { kind: "loading"; keyword: string }
  | { kind: "done"; keyword: string; domain: string; result: CheckResult }
  | { kind: "error"; message: string }
  // Hitting the anonymous-check limit is expected behaviour, not a failure —
  // it gets its own phase so it can be shown as a calm notice, not a red error.
  | { kind: "ratelimit"; message: string }
  | { kind: "timeout" };

// The v2 /api/check runs the DataForSEO lookup synchronously and can take up to
// ~45s to return, so give the request a little headroom before we give up.
const CHECK_TIMEOUT_MS = 60_000;

/** A single SERP row, as returned by the v2 /api/check response. */
type SerpRow = {
  position: number;
  domain: string;
  url: string;
  title: string;
  snippet: string | null;
};

export function SerpForm({
  /**
   * Label for the submit button. Defaults to the string this component has
   * always rendered, so /serp-checker, /rank-tracker and
   * /website-ranking-checker are untouched; the ad landers pass their own
   * campaign wording. Includes its own arrow, since the arrow is part of the
   * label rather than something the button adds.
   */
  submitLabel = "Check Rankings →",
  /**
   * When set, the submit button also reports itself as a campaign CTA under this
   * page id — `check_rankings_click`, fired on the CLICK.
   *
   * Opt-in for the same reason submitLabel is: /serp-checker, /rank-tracker and
   * /website-ranking-checker render this form too, and they are organic pages
   * with no landing-page funnel to feed. Undefined leaves them exactly as they
   * were.
   *
   * Distinct from `serp_checker_used`, which fires only after a check SUCCEEDS —
   * so it silently drops rate-limited, timed-out and errored attempts. The gap
   * between the two is the share of people who asked for a check and did not get
   * one, which is worth being able to see.
   */
  ctaPage,
  /** Translated form text (Spanish / Portuguese pages); anything left out stays English. */
  labels,
  /**
   * "checker" is /serp-checker's keyword-first layout (redlines): website and
   * competitor optional, live allowance counter, sample report under the form,
   * and the CheckerReport results. Other pages keep the default form.
   */
  variant = "default",
  /** Result text for variant "tracker" (/rank-tracker in en / es / pt). */
  trackerText,
}: {
  submitLabel?: string;
  ctaPage?: string;
  labels?: Partial<SerpFormLabels>;
  /** "tracker": /rank-tracker's inline position result, save offer and limit notice. */
  variant?: "default" | "checker" | "tracker" | "website";
  trackerText?: TrackerResultText;
} = {}) {
  const L = { ...FORM_LABELS_EN, ...labels };
  const checker = variant === "checker";
  const tracker = variant === "tracker" && !!trackerText;
  // /website-ranking-checker: domain-first, one website's position and the results above it.
  const website = variant === "website";
  // The redesigned variants read the live allowance and never show the blurred teaser.
  const live = checker || tracker || website;
  // First-party events for /website-ranking-checker, without the keyword or domain.
  const siteEvent = (name: string, props: Record<string, unknown> = {}) => {
    if (website) track(`website_rank_${name}`, { country, device, ...props });
  };
  const appUrl = useAppUrl();
  const [domain, setDomain] = useState("");
  const [competitor, setCompetitor] = useState("");
  const [quota, setQuota] = useState<Quota | null>(null);
  const [keyword, setKeyword] = useState("");
  // Preselected to the visitor's own country once it is known (India until then,
  // or when they can't be placed); never overrides one they picked.
  const [country, pickCountry] = useVisitorCountry("in");
  const [device, setDevice] = useState<Device>("desktop");
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });


  // Required fields: shown once the visitor tries to check, cleared as they type.
  const [showErrors, setShowErrors] = useState(false);
  const domainRef = useRef<HTMLInputElement>(null);
  const keywordRef = useRef<HTMLInputElement>(null);

  const abortRef = useRef<AbortController | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const kw = keyword.trim();
    const dom = domain.trim();
    // The checker variant reads the SERP without a domain; the domain only highlights.
    if (!kw || (!dom && !checker) || looksLikeUrl(kw)) {
      setShowErrors(true);
      (dom || checker ? keywordRef : domainRef).current?.focus();
      return;
    }

    // The CTA itself: recorded here, at the click, so it counts the intent even
    // when the check below rate-limits, times out or errors. Only on the ad
    // landers (see ctaPage).
    if (ctaPage) {
      trackLanding("check_rankings_click", {
        placement: "hero_check",
        page: ctaPage,
        domain: dom,
        keyword: kw,
        country,
        device,
      });
    }

    siteEvent("check_started");

    // Cancel any in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    // Bound the (synchronous, potentially ~45s) check so a stuck request can't
    // hang the UI — the abort surfaces as the friendly "taking longer" notice.
    const timeout = setTimeout(() => controller.abort(), CHECK_TIMEOUT_MS);
    setPhase({ kind: "loading", keyword: kw });

    try {
      const token = await getTurnstileToken();
      const res = await fetch(`${BACKEND_URL}/api/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...turnstileHeaders(token) },
        body: JSON.stringify({ keyword: kw, domain: dom || undefined, country, device }),
        signal: controller.signal,
      });
      if (live) setQuota(readQuota(res) ?? quota);

      if (res.status === 429) {
        siteEvent("quota_blocked");
        if (checker || tracker) track(tracker ? "rank_tracker_quota_blocked" : "serp_quota_blocked", { country, device });
        setPhase({ kind: "ratelimit", message: "You've reached the free check limit." });
        return;
      }

      if (res.status === 403) {
        setPhase({ kind: "error", message: "We couldn't verify you're human. Please try again." });
        return;
      }

      const failText = tracker ? trackerText!.error : website ? "Results couldn't load. Retry this check." : "Couldn't load results. Try again.";
      if (!res.ok || res.status === 504) siteEvent("check_error", { status: res.status });
      if (res.status === 504) {
        setPhase(live ? { kind: "error", message: failText } : { kind: "timeout" });
        return;
      }

      if (!res.ok) {
        setPhase({ kind: "error", message: live ? failText : `Server error: ${res.status} ${res.statusText}` });
        return;
      }

      // v2 returns the SERP inline: `results` is the top organic list (which
      // includes the target domain when it ranks), plus the rank and the metrics
      // the results panel surfaces (difficulty, top competitor, related searches…).
      const data = (await res.json()) as {
        position?: number | null;
        url?: string | null;
        results?: SerpRow[];
        keywordDifficulty?: number | null;
        totalResults?: number;
        topCompetitor?: { domain: string; position: number } | null;
        country?: string;
        device?: Device;
        checkedAt?: string;
        serpFeatures?: { relatedSearches?: string[] } & Record<string, unknown>;
      };

      const rows: Competitor[] = (data.results ?? []).map((r) => ({
        position: r.position,
        domain: r.domain,
        url: r.url,
        title: r.title,
        snippet: r.snippet ?? "",
      }));

      pushDataLayer({ event: "serp_check_completed" });
      // First-party activation signal: this visitor used the free checker. SerpForm
      // is shared by the serp-checker, rank-tracker and website-ranking-checker pages,
      // so `tool` records which one fired it.
      track("serp_checker_used", {
        keyword: kw,
        domain: dom,
        country,
        device,
        tool: window.location.pathname,
      });
      setPhase({
        kind: "done",
        keyword: kw,
        domain: dom,
        result: {
          position: data.position ?? null,
          competitors: rows,
          difficulty: data.keywordDifficulty ?? null,
          topDomain: data.topCompetitor?.domain ?? rows[0]?.domain ?? null,
          resultsScanned: data.totalResults ?? rows.length,
          country: data.country ?? country,
          device: data.device ?? device,
          checkedAt: data.checkedAt ?? new Date().toISOString(),
          relatedSearches: (data.serpFeatures?.relatedSearches ?? []).slice(0, 6),
          features: featureLabels(data.serpFeatures),
          rankingUrl: data.url ?? null,
        },
      });
      // Guest completions, counted apart from saved projects: no keyword or domain.
      if (tracker) track("rank_tracker_guest_check", { found: data.position != null, country, device });
      siteEvent(data.position != null ? "check_completed" : "no_match");
    } catch (err) {
      if (live) {
        // Never shown as an unranked result: a failed request is only ever an error.
        siteEvent("check_error", { status: 0 });
        setPhase({ kind: "error", message: tracker ? trackerText!.error : website ? "Results couldn't load. Retry this check." : "Couldn't load results. Try again." });
      } else if ((err as Error).name === "AbortError") {
        setPhase({ kind: "timeout" });
      } else {
        setPhase({ kind: "error", message: "Could not reach the server. Check your connection and try again." });
      }
    } finally {
      clearTimeout(timeout);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setPhase({ kind: "idle" });
  };

  const isChecking = phase.kind === "loading";
  // A URL as the keyword checks nothing useful (and costs a check), so it is
  // refused with an explanation under the field instead.
  const keywordIsUrl = looksLikeUrl(keyword.trim());
  const submitDisabled = isChecking;
  const domainError = showErrors && !domain.trim() && !checker;
  const keywordError = showErrors && !keyword.trim();

  // ─── Form (always visible) + results panel rendered below it once done ────
  return (
    <>
      <div
        className="fs-serp-card-wrap"
        id={checker ? "checker" : undefined}
        style={{ position: "relative", maxWidth: 920, margin: "0 auto", ...(checker ? { scrollMarginTop: 90 } : {}) }}
      >
      <div className="fs-serp-halo" aria-hidden="true" />
      <div
        className="fs-serp-card"
        style={{
          position: "relative",
          background: "#fff",
          borderRadius: 20,
          padding: 28,
          boxShadow: "0 20px 60px rgba(0,0,0,.18)",
          textAlign: "left",
        }}
      >
        <form onSubmit={submit} noValidate id={live ? "fs-checker-form" : undefined}>
          {(() => {
            const websiteField = (
            <label style={{ display: "block" }}>
              <span style={labelStyle}>{L.website}</span>
              <input
                type="text"
                required={!checker}
                ref={domainRef}
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder={L.websitePlaceholder}
                disabled={isChecking}
                aria-invalid={domainError || undefined}
                aria-describedby={domainError ? "fs-website-error" : undefined}
                className="fs-serp-input"
                style={domainError ? { ...inputStyle, borderColor: COLORS.red } : inputStyle}
              />
              {domainError && (
                <span id="fs-website-error" role="alert" style={{ ...hintStyle, color: COLORS.red }}>
                  {L.websiteRequired}
                </span>
              )}
            </label>
            );
            const keywordField = (
            <label style={{ display: "block" }}>
              <span style={labelStyle}>{L.keyword}</span>
              <input
                type="text"
                required
                id={live ? "checker-keyword" : undefined}
                ref={keywordRef}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onPaste={(e) => {
                  // A URL pasted here belongs in "Your website".
                  const pasted = e.clipboardData.getData("text").trim();
                  if (!looksLikeUrl(pasted)) return;
                  e.preventDefault();
                  setDomain(pasted);
                }}
                placeholder={L.keywordPlaceholder}
                disabled={isChecking}
                aria-invalid={keywordError || keywordIsUrl || undefined}
                aria-describedby="fs-keyword-note"
                className="fs-serp-input"
                style={keywordError || keywordIsUrl ? { ...inputStyle, borderColor: COLORS.red } : inputStyle}
              />
              {/* Replays: one visitor put their URL here, another clicked in three
                  times, typed nothing and left. Say what a keyword is. */}
              {keywordIsUrl ? (
                <span id="fs-keyword-note" role="alert" style={{ ...hintStyle, color: COLORS.red }}>
                  {L.keywordIsUrl}
                </span>
              ) : keywordError ? (
                <span id="fs-keyword-note" role="alert" style={{ ...hintStyle, color: COLORS.red }}>
                  {L.keywordRequired}
                </span>
              ) : (
                <span id="fs-keyword-note" style={hintStyle}>{L.keywordHint}</span>
              )}
            </label>
            );
            if (!checker) {
              return (
                <div
                  className="fs-form-grid"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}
                >
                  {websiteField}
                  {keywordField}
                </div>
              );
            }
            // Checker: keyword first; website and competitor only highlight matches.
            return (
              <>
                <div style={{ marginBottom: 16 }}>{keywordField}</div>
                <div
                  className="fs-form-grid"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}
                >
                  {websiteField}
                  <label style={{ display: "block" }}>
                    <span style={labelStyle}>Competitor (optional)</span>
                    <input
                      type="text"
                      value={competitor}
                      onChange={(e) => setCompetitor(e.target.value)}
                      placeholder="e.g. competitor.com"
                      disabled={isChecking}
                      className="fs-serp-input"
                      style={inputStyle}
                    />
                    <span style={hintStyle}>Highlighted in the same results. Costs nothing extra.</span>
                  </label>
                </div>
              </>
            );
          })()}

          <div
            className="fs-form-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}
          >
            <label style={{ display: "block" }}>
              <span style={labelStyle}>{L.country}</span>
              <select
                value={country}
                onChange={(e) => pickCountry(e.target.value)}
                disabled={isChecking}
                aria-label="Country"
                className="fs-serp-input"
                style={{
                  ...inputStyle,
                  background: "#fff",
                  appearance: "none",
                  cursor: isChecking ? "default" : "pointer",
                }}
              >
                <optgroup label="Popular">
                  {POPULAR_LOCATIONS.map((l) => (
                    <option key={`p-${l.code}`} value={l.code}>
                      {l.name} {flagFor(l.code)}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="All countries">
                  {OTHER_LOCATIONS.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name} {flagFor(l.code)}
                    </option>
                  ))}
                </optgroup>
              </select>
              {checker && <span style={hintStyle}>{COUNTRY_COUNT} countries supported, at country level.</span>}
            </label>
            <div>
              <span style={labelStyle}>{L.device}</span>
              <div
                style={{
                  marginTop: 6,
                  background: COLORS.softGray,
                  padding: 4,
                  borderRadius: 10,
                  position: "relative",
                  display: "flex",
                  height: 46,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 4,
                    bottom: 4,
                    width: "calc(50% - 4px)",
                    background: COLORS.blue,
                    borderRadius: 8,
                    transition: "transform .3s ease",
                    transform: `translateX(${device === "desktop" ? 0 : "100%"})`,
                  }}
                />
                {(["desktop", "mobile"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDevice(d)}
                    disabled={isChecking}
                    style={{
                      position: "relative",
                      background: "transparent",
                      border: "none",
                      flex: 1,
                      fontSize: 14,
                      fontWeight: 600,
                      color: device === d ? "#fff" : COLORS.black,
                      cursor: isChecking ? "default" : "pointer",
                      textTransform: "capitalize",
                      fontFamily: "inherit",
                    }}
                  >
                    {d === "desktop" ? L.desktop : L.mobile}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitDisabled}
            className="fs-serp-submit"
            style={{
              width: "100%",
              background: COLORS.blue,
              color: "#fff",
              border: "none",
              padding: "16px 24px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              cursor: submitDisabled ? "default" : "pointer",
              letterSpacing: "-.1px",
              boxShadow: "0 8px 22px rgba(4,84,255,.25)",
              opacity: submitDisabled ? 0.65 : 1,
              transition: "opacity .2s ease",
            }}
          >
            {isChecking ? L.checking : submitLabel}
          </button>
          {website && (
            <p role="status" aria-live="polite" style={{ margin: "12px 0 0", fontSize: 13, lineHeight: 1.5, color: COLORS.gray, textAlign: "center" }}>
              {quota
                ? `${quota.remaining} of ${quota.limit} free checks left today. Resets ${resetIn(quota.resetSecs)}.`
                : `${GUEST_CHECKS_PER_DAY} free checks a day • No sign-up or card.`}{" "}
              <a href="#example" style={{ color: COLORS.blue, fontWeight: 600 }}>View sample result</a>
              {phase.kind === "done" && (
                <span style={{ display: "block", marginTop: 4 }}>
                  Rerunning with another country or device uses another free check.
                </span>
              )}
            </p>
          )}
          {checker && (
            <p role="status" aria-live="polite" style={{ margin: "12px 0 0", fontSize: 13, lineHeight: 1.5, color: COLORS.gray, textAlign: "center" }}>
              {quota
                ? `${quota.remaining} of ${quota.limit} free checks left. Resets ${resetIn(quota.resetSecs)}.`
                : `1 keyword per check • ${GUEST_CHECKS_PER_DAY} free checks a day • No sign-up or credit card.`}{" "}
              <a href="#sample" style={{ color: COLORS.blue, fontWeight: 600 }}>View sample results</a>
              {phase.kind === "done" && (
                <span style={{ display: "block", marginTop: 4 }}>
                  Checking it again on {device === "mobile" ? "desktop" : "mobile"} or in another country uses another free check.
                </span>
              )}
            </p>
          )}
        </form>

        {/* Loading / polling status */}
        {isChecking && (
          <p
            role={live ? "status" : undefined}
            style={{
              margin: "16px 0 0",
              fontSize: 13,
              lineHeight: 1.5,
              color: COLORS.gray,
              textAlign: "center",
            }}
          >
            {L.sitTight.replace("{keyword}", (phase as { keyword: string }).keyword)}
          </p>
        )}

        {/* Error — something actually went wrong */}
        {phase.kind === "error" && (
          <div
            role={live ? "alert" : undefined}
            style={{
              marginTop: 16,
              padding: "12px 16px",
              borderRadius: 10,
              background: COLORS.redBg,
              border: `1px solid ${COLORS.red}`,
              fontSize: 13,
              lineHeight: 1.5,
              color: COLORS.red,
            }}
          >
            {phase.message}
            {live && (
              <>
                {" "}
                <button type="submit" form="fs-checker-form" style={{ background: "none", border: "none", padding: 0, color: COLORS.red, fontWeight: 700, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", fontSize: 13 }}>
                  {tracker ? trackerText!.retry : "Try again"}
                </button>
              </>
            )}
          </div>
        )}

        {/* Timeout */}
        {phase.kind === "timeout" && (
          <div
            style={{
              marginTop: 16,
              padding: "12px 16px",
              borderRadius: 10,
              background: COLORS.softGray,
              border: `1px solid ${COLORS.border}`,
              fontSize: 13,
              lineHeight: 1.5,
              color: COLORS.gray,
            }}
          >
            This is taking longer than usual.{" "}
            <a
              href={appUrl("/signup")}
              onClick={() => pushDataLayer({ event: "cta_click" })}
              style={{ color: COLORS.blue, fontWeight: 600, textDecoration: "underline" }}
            >
              Sign up to finish your check
            </a>{" "}
            and get full results.
          </div>
        )}
      </div>
      </div>

      {checker && (
        <>
          {phase.kind === "done" ? (
            <div style={{ maxWidth: 920, margin: "24px auto 0" }}>
              <CheckerReport
                keywords={[{ keyword: phase.keyword, rows: phase.result.competitors, features: phase.result.features, difficulty: phase.result.difficulty }]}
                country={phase.result.country}
                device={phase.result.device}
                checkedAt={phase.result.checkedAt}
                domain={phase.domain}
                competitor={competitor}
                footer={<CheckerFooter phase={phase} onReset={reset} />}
              />
            </div>
          ) : (
            <>
              {phase.kind === "ratelimit" && (
                <div role="alert" style={{ maxWidth: 920, margin: "24px auto 0", padding: "16px 20px", borderRadius: 14, background: "#fff", color: COLORS.black, fontSize: 14.5, lineHeight: 1.55, textAlign: "left" }}>
                  <strong>You&apos;ve used today&apos;s free checks.</strong>{" "}
                  {quota ? `They reset ${resetIn(quota.resetSecs)}.` : "They reset within 24 hours."} Explore the sample report below
                  meanwhile, or{" "}
                  <a href="/rank-tracker" onClick={() => track("serp_tracker_click", { placement: "limit" })} style={{ color: COLORS.blue, fontWeight: 600 }}>
                    track rankings over time
                  </a>
                  .
                </div>
              )}
              <SampleReport />
            </>
          )}
        </>
      )}

      {tracker && phase.kind === "done" && (
        <TrackerResult phase={phase} t={trackerText!} deviceLabel={phase.result.device === "mobile" ? L.mobile : L.desktop} onReset={reset} />
      )}

      {tracker && phase.kind === "ratelimit" && (
        <div role="alert" style={{ maxWidth: 920, margin: "24px auto 0", padding: "16px 20px", borderRadius: 14, background: "#fff", color: COLORS.black, fontSize: 14.5, lineHeight: 1.55, textAlign: "left" }}>
          <strong>{trackerText!.limit}</strong>{" "}
          {quota ? trackerText!.resets.replace("{when}", relTime(quota.resetSecs, trackerText!.locale)) : ""} {trackerText!.limitNext}
        </div>
      )}

      {website && phase.kind === "done" && (
        <div style={{ maxWidth: 920, margin: "24px auto 0" }}>
          <RankResult
            live
            keyword={phase.keyword}
            domain={phase.domain}
            country={phase.result.country}
            device={phase.result.device}
            checkedAt={phase.result.checkedAt}
            rows={phase.result.competitors}
            checked={phase.result.resultsScanned}
            footer={
              <>
                <TrackKeyword domain={phase.domain} keyword={phase.keyword} country={phase.result.country} device={phase.result.device} label="Track this keyword →" note="Saving starts a free trial. Automatic daily checks need a paid plan." />
                <button type="button" onClick={reset} style={{ background: "none", border: "none", color: COLORS.blue, cursor: "pointer", fontSize: 13.5, fontWeight: 600, textDecoration: "underline", fontFamily: "inherit", padding: 0 }}>
                  Check another keyword
                </button>
              </>
            }
          />
        </div>
      )}

      {website && phase.kind === "ratelimit" && (
        <div role="alert" style={{ maxWidth: 920, margin: "24px auto 0", padding: "16px 20px", borderRadius: 14, background: "#fff", color: COLORS.black, fontSize: 14.5, lineHeight: 1.55, textAlign: "left" }}>
          <strong>You&apos;ve used today&apos;s free checks.</strong>{" "}
          {quota ? `They reset ${resetIn(quota.resetSecs)}.` : "They reset within 24 hours."}{" "}
          <a href="#example" style={{ color: COLORS.blue, fontWeight: 600 }}>View the sample result</a> or{" "}
          <a href="/rank-tracker" style={{ color: COLORS.blue, fontWeight: 600 }}>save keywords in Rank Tracker</a>.
        </div>
      )}

      {!live && phase.kind === "done" && (
        <div style={{ marginTop: 24 }}>
          <ResultsPanel phase={phase} onReset={reset} />
        </div>
      )}

      {/* Free-limit teaser — hitting the daily anonymous quota is expected
          behaviour, not an error. A plausible-looking result sits behind the
          popup (top rows sharp, like the real report; a couple more rows
          blurred underneath, same "locked preview" treatment as the real
          results panel) so the visitor sees there's something worth
          unlocking, rather than staring at an empty error state. */}
      {!live && phase.kind === "ratelimit" && (
        <div style={{ marginTop: 24, position: "relative", maxWidth: 920, margin: "24px auto 0" }}>
          <FakeResultsPreview domain={domain.trim() || "yoursite.com"} keyword={keyword.trim() || "your keyword"} country={country} device={device} />
          <SignupTeaserModal keyword={keyword.trim()} domain={domain.trim()} country={country} device={device} onClose={reset} />
        </div>
      )}
    </>
  );
}

/** A plausible-looking (but fake) result, blurred behind the signup teaser modal. */
function buildTeaserResult(domain: string, keyword: string, country: string, device: Device): CheckResult {
  const slug = keyword.trim().toLowerCase().replace(/\s+/g, "-") || "topic";
  return {
    position: null,
    difficulty: 58,
    topDomain: "leadingbrand.com",
    resultsScanned: 100,
    country,
    device,
    checkedAt: new Date().toISOString(),
    relatedSearches: [],
    features: null,
    competitors: [
      {
        position: 1,
        domain: "leadingbrand.com",
        url: `https://leadingbrand.com/${slug}`,
        title: `The Complete Guide to ${keyword}`,
        snippet: `Everything you need to know about ${keyword}, updated for 2026.`,
      },
      {
        position: 2,
        domain: "topcompetitor.io",
        url: `https://topcompetitor.io/blog/${slug}`,
        title: `${keyword} — Compared & Ranked`,
        snippet: `We compared the top options for ${keyword} so you don't have to.`,
      },
      {
        position: 3,
        domain: domain,
        url: `https://${domain}/${slug}`,
        title: `Best ${keyword} in 2026`,
        snippet: `Our picks for the best ${keyword}, tested and reviewed.`,
      },
      {
        position: 4,
        domain: "risingstar.co",
        url: `https://risingstar.co/${slug}`,
        title: `${keyword}: What Actually Works`,
        snippet: `A practical breakdown of ${keyword}, with real examples.`,
      },
      {
        position: 5,
        domain: "nichehub.com",
        url: `https://nichehub.com/${slug}`,
        title: `${keyword} — Full Breakdown`,
        snippet: `Everything worth knowing about ${keyword} in one place.`,
      },
    ],
  };
}

function FakeResultsPreview({ domain, keyword, country, device }: { domain: string; keyword: string; country: string; device: Device }) {
  const result = buildTeaserResult(domain, keyword, country, device);
  const { competitors, difficulty, topDomain, resultsScanned } = result;
  const kd = difficulty != null ? difficultyBadge(difficulty) : null;
  const visible = competitors.slice(0, 3);
  const locked = competitors.slice(3, 5);

  return (
    // animation: "none" freezes the card-wrap/halo/float animations that the
    // hero demo normally uses — the dim+blur overlay on top is static, so a
    // moving card would drift out of alignment with it.
    <div className="fs-serp-card-wrap" style={{ position: "relative", maxWidth: 920, margin: "0 auto", animation: "none" }}>
      <div className="fs-serp-halo" aria-hidden="true" style={{ animation: "none", opacity: 0.55 }} />
      <div
        className="fs-serp-card"
        style={{
          position: "relative",
          background: "#fff",
          borderRadius: 20,
          padding: 22,
          boxShadow: "0 20px 60px rgba(0,0,0,.18)",
          textAlign: "left",
          animation: "none",
        }}
      >
        <p style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700, color: COLORS.black, lineHeight: 1.3 }}>
          <span style={{ color: COLORS.blue }}>{domain}</span> ranks for &ldquo;{keyword}&rdquo;
        </p>
        <p style={{ margin: "0 0 14px", fontSize: 13, color: COLORS.subtle }}>
          {countryName(country)} · {device === "mobile" ? "Mobile" : "Desktop"} · scanned just now
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
          <StatTile label="Difficulty">
            {kd ? (
              <>
                {difficulty} <span style={{ fontSize: 14, fontWeight: 600, color: kd.color }}>{kd.label}</span>
              </>
            ) : (
              "—"
            )}
          </StatTile>
          <StatTile label="Top domain">{topDomain ?? "—"}</StatTile>
          <StatTile label="Results scanned">{resultsScanned}</StatTile>
        </div>
        <h3 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: COLORS.black }}>Top results right now</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 8 }}>
          {visible.map((row, i) => (
            <ResultRow key={row.position} row={row} rank={i + 1} own={row.domain.toLowerCase() === domain.toLowerCase()} />
          ))}
        </div>

        {/* Locked preview — same blurred "see more" treatment as the real
            results panel, just below the sharp top results. */}
        <div style={{ position: "relative" }}>
          <div className="fs-serp-locked">
            {locked.map((row, i) => (
              <ResultRow key={row.position} row={row} rank={i + 4} own={false} />
            ))}
          </div>
          <div className="fs-serp-lock-overlay">
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: "#fff",
                boxShadow: "0 6px 20px rgba(0,0,0,.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.blue,
              }}
            >
              <LockIcon size={18} />
            </span>
            <p style={{ margin: "10px 0 0", maxWidth: 380, fontSize: 13, fontWeight: 600, color: COLORS.black, textAlign: "center", lineHeight: 1.4 }}>
              See all {resultsScanned} competitors and your exact position.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignupTeaserModal({ keyword, domain, country, device, onClose }: { keyword: string; domain: string; country: string; device: string; onClose: () => void }) {
  const appUrl = useAppUrl();
  // Everything they typed rides along, so their first project starts filled in
  // (the app validates each value again).
  const qs = new URLSearchParams({ keyword, domain, country, device }).toString();
  const signupHref = appUrl(`/signup?${qs}`);
  const loginHref = appUrl(`/login?${qs}`);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1000,
        background: "rgba(10,10,20,.6)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
        borderRadius: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          background: "#fff",
          borderRadius: 20,
          padding: "36px 30px",
          maxWidth: 400,
          width: "100%",
          textAlign: "center",
          boxShadow: "0 30px 80px rgba(0,0,0,.35)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "none",
            border: "none",
            fontSize: 18,
            lineHeight: 1,
            color: COLORS.subtle,
            cursor: "pointer",
            padding: 4,
          }}
        >
          ✕
        </button>
        <span
          style={{
            display: "inline-flex",
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: COLORS.blueBg,
            color: COLORS.blue,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <LockIcon size={22} />
        </span>
        <h3 style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 700, color: COLORS.black, letterSpacing: "-.2px" }}>
          You&apos;ve used today&apos;s 2 free checks
        </h3>
        <p style={{ margin: "0 0 22px", fontSize: 13.5, lineHeight: 1.55, color: COLORS.gray }}>
          Sign up free to unlock this full report and get <strong style={{ color: COLORS.black }}>100 credits a month for 3 months</strong> —
          no credit card required.
        </p>
        <a
          href={signupHref}
          onClick={() => pushDataLayer({ event: "cta_click" })}
          style={{
            display: "inline-block",
            width: "100%",
            background: COLORS.blue,
            color: "#fff",
            padding: "14px 24px",
            borderRadius: 12,
            fontSize: 15,
            fontWeight: 600,
            textDecoration: "none",
            letterSpacing: "-.1px",
            boxShadow: "0 8px 22px rgba(4,84,255,.25)",
          }}
        >
          Sign up free — unlock the full report
        </a>
        <p
          style={{ margin: "10px 0 0", fontSize: 12.5, color: COLORS.subtle, display: "flex", gap: 7, alignItems: "center", justifyContent: "center" }}
        >
          <GoogleLogo size={15} /> Sign up with Google in one click
        </p>
        <p style={{ margin: "16px 0 0", fontSize: 12.5, color: COLORS.gray }}>
          Already have an account?{" "}
          <a href={loginHref} onClick={() => pushDataLayer({ event: "cta_click" })} style={{ color: COLORS.blue, fontWeight: 600, textDecoration: "underline" }}>
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}

// ─── Results panel ─────────────────────────────────────────────────────────────

type DonePhase = {
  kind: "done";
  keyword: string;
  domain: string;
  result: CheckResult;
};

function ResultsPanel({ phase, onReset }: { phase: DonePhase; onReset: () => void }) {
  const appUrl = useAppUrl();
  const { keyword, domain, result } = phase;
  const { position, competitors, difficulty, topDomain, resultsScanned, country, device, checkedAt, relatedSearches } =
    result;
  // The public check fetches the top 10 (runLiveCheck depth 10) and shows all of
  // them; 11–100 are the signup unlock, so the blurred rows below are stand-ins.
  const visible = competitors.slice(0, FREE_RESULTS);
  const kd = difficulty != null ? difficultyBadge(difficulty) : null;
  const pills = (relatedSearches.length ? relatedSearches : FALLBACK_RELATED).slice(0, 6);
  // The checked site rides along with the keyword, so the first project in the
  // app starts with both instead of an empty form.
  const handoff = (kw: string) => new URLSearchParams({ keyword: kw, domain, country, device }).toString();
  const signupHref = (kw: string) => appUrl(`/signup?${handoff(kw)}`);
  // "People also check" pills send visitors to the product login page (same
  // values carried through so the app can continue that check after auth).
  const loginHref = (kw: string) => appUrl(`/login?${handoff(kw)}`);

  // The blurred 11–100 preview pulls more clicks than the CTA button, so it
  // leads to sign-up too. Only it: the whole card used to, and on phones the
  // taps of someone reading their results kept throwing them onto the sign-up
  // page (a replay shows a visitor sent there twice, who then left).
  const onLockedClick = () => {
    pushDataLayer({ event: "cta_click" });
    track("serp_locked_click_through", { keyword, country, device });
    window.location.href = signupHref(keyword);
  };

  return (
    <div className="fs-serp-card-wrap" style={{ position: "relative", maxWidth: 920, margin: "0 auto" }}>
      <div className="fs-serp-halo" aria-hidden="true" />
      <div
        className="fs-serp-card"
        style={{
          position: "relative",
          background: "#fff",
          borderRadius: 20,
          padding: 22,
          boxShadow: "0 20px 60px rgba(0,0,0,.18)",
          textAlign: "left",
        }}
      >
        {/* Headline */}
        <p style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700, color: COLORS.black, lineHeight: 1.3, letterSpacing: "-.3px" }}>
          {position !== null ? (
            <>
              <span style={{ color: COLORS.blue }}>{domain}</span> ranks{" "}
              <span style={{ color: COLORS.green }}>#{position}</span> for &ldquo;{keyword}&rdquo;
            </>
          ) : (
            <>
              <span style={{ color: COLORS.blue }}>{domain}</span>{" "}
              {`isn't ranking in the top ${resultsScanned} for “${keyword}” yet — but here's who is.`}
            </>
          )}
        </p>

        {/* Context subline */}
        <p style={{ margin: "0 0 14px", fontSize: 13, color: COLORS.subtle }}>
          {countryName(country)} · {device === "mobile" ? "Mobile" : "Desktop"} · scanned {timeAgo(checkedAt)}
        </p>

        <TrackKeyword domain={domain} keyword={keyword} country={country} device={device} />

        {/* Stat tiles */}
        <div
          className="fs-serp-stats"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}
        >
          <StatTile label="Difficulty">
            {kd ? (
              <>
                {difficulty} <span style={{ fontSize: 14, fontWeight: 600, color: kd.color }}>{kd.label}</span>
              </>
            ) : (
              "—"
            )}
          </StatTile>
          <StatTile label="Top domain">{topDomain ?? "—"}</StatTile>
          <StatTile label="Results scanned">{resultsScanned}</StatTile>
        </div>

        <MapsSuggestion keyword={keyword} domain={domain} country={country} />

        {/* Top results */}
        <h3 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: COLORS.black }}>
          Top {visible.length || FREE_RESULTS} results right now
        </h3>

        {visible.length === 0 ? (
          <p style={{ fontSize: 14, color: COLORS.gray, margin: "0 0 20px" }}>
            No results returned for this keyword.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 8 }}>
            {visible.map((row, i) => (
              <ResultRow key={row.position} row={row} rank={i + 1} own={row.domain.toLowerCase() === domain.toLowerCase()} />
            ))}
          </div>
        )}

        {/* Locked 11–100 — the signup unlock, blurred behind the gate */}
        {visible.length > 0 && (
          <div onClick={onLockedClick} style={{ position: "relative", marginBottom: 16, cursor: "pointer" }}>
            <div className="fs-serp-locked" inert>
              {LOCKED_PLACEHOLDERS.map((row, i) => (
                <ResultRow key={row.position} row={row} rank={visible.length + i + 1} own={false} />
              ))}
            </div>
            <div className="fs-serp-lock-overlay">
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: "#fff",
                  boxShadow: "0 6px 20px rgba(0,0,0,.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.blue,
                }}
              >
                <LockIcon size={18} />
              </span>
              <p style={{ margin: "10px 0 0", maxWidth: 420, fontSize: 13, fontWeight: 600, color: COLORS.black, textAlign: "center", lineHeight: 1.4 }}>
                Create a free account to unlock the full top 100 results and save keywords to a tracking
                project.
              </p>
            </div>
          </div>
        )}

        {/* Signup CTA */}
        <div style={{ textAlign: "center" }}>
          <a
            href={signupHref(keyword)}
            onClick={() => pushDataLayer({ event: "cta_click" })}
            style={{
              display: "inline-block",
              background: COLORS.blue,
              color: "#fff",
              padding: "13px 26px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "-.1px",
              boxShadow: "0 8px 22px rgba(4,84,255,.25)",
            }}
          >
            Create a free account — see all 100 results →
          </a>
          <p
            style={{
              margin: "8px 0 0",
              fontSize: 12.5,
              color: COLORS.subtle,
              display: "flex",
              gap: 7,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GoogleLogo size={15} /> No credit card · sign up with Google in one click
          </p>
          <p style={{ margin: "8px 0 0", fontSize: 12.5, color: COLORS.gray }}>
            Track your keywords on FreeSERP, free for your first 3 months
          </p>
        </div>

        {/* People also check */}
        {pills.length > 0 && (
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${COLORS.border}` }}>
            <p style={{ margin: "0 0 8px", fontSize: 11, fontWeight: 700, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em" }}>
              People also check
            </p>
            <div className="fs-serp-pills">
              {pills.map((term) => (
                <a
                  key={term}
                  href={loginHref(term)}
                  onClick={() => pushDataLayer({ event: "cta_click" })}
                  className="fs-serp-pill"
                >
                  {term}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Reset */}
        <p style={{ margin: "10px 0 0", textAlign: "center", fontSize: 13 }}>
          <button
            type="button"
            onClick={onReset}
            style={{
              background: "none",
              border: "none",
              color: COLORS.blue,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "underline",
              fontFamily: "inherit",
              padding: 0,
            }}
          >
            Check another keyword
          </button>
        </p>
      </div>
    </div>
  );
}

/** "in 21 hours" in the page's language. */
function relTime(secs: number, locale: string): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  return secs < 3600 ? rtf.format(Math.max(1, Math.round(secs / 60)), "minute") : rtf.format(Math.round(secs / 3600), "hour");
}

/**
 * /rank-tracker's guest result (redline notes 02–04): only the recorded position,
 * ranking URL, country, device and time, then the save offer with its trial terms.
 * It stays on screen whether or not the visitor saves.
 */
function TrackerResult({ phase, t, deviceLabel, onReset }: { phase: DonePhase; t: TrackerResultText; deviceLabel: string; onReset: () => void }) {
  const { keyword, domain, result } = phase;
  const when = new Date(result.checkedAt);
  const time = Number.isFinite(when.getTime())
    ? when.toLocaleString(t.locale, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" })
    : "";
  return (
    <div className="fs-serp-card" role="status" style={{ position: "relative", maxWidth: 920, margin: "24px auto 0", background: "#fff", borderRadius: 20, padding: 22, boxShadow: "0 20px 60px rgba(0,0,0,.18)", textAlign: "left" }}>
      <p style={{ margin: "0 0 4px", fontSize: 13, color: COLORS.subtle }}>
        &ldquo;{keyword}&rdquo; · {domain} · {countryName(result.country)} · {deviceLabel} · {t.checked} {time}
      </p>
      {result.position != null ? (
        <>
          <p style={{ margin: "6px 0 0", fontSize: 13, fontWeight: 600, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em" }}>{t.position}</p>
          <p style={{ margin: "2px 0 0", fontSize: 40, fontWeight: 700, color: COLORS.blue, lineHeight: 1.1 }}>#{result.position}</p>
          {result.rankingUrl && (
            <p style={{ margin: "8px 0 0", fontSize: 14, color: COLORS.black, overflowWrap: "anywhere" }}>
              <strong>{t.rankingUrl}:</strong>{" "}
              <a href={result.rankingUrl} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.green }}>
                {result.rankingUrl.replace(/^https?:\/\//, "")}
              </a>
            </p>
          )}
        </>
      ) : (
        <p style={{ margin: "8px 0 0", fontSize: 16, fontWeight: 600, color: COLORS.black }}>
          {t.noMatch.replace("{n}", String(result.resultsScanned))}
        </p>
      )}
      <div style={{ marginTop: 16 }}>
        <TrackKeyword domain={domain} keyword={keyword} country={result.country} device={result.device} label={`${t.save} →`} note={t.trialTerms} />
      </div>
      <p style={{ margin: "4px 0 0", fontSize: 13.5, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <button type="button" onClick={onReset} style={{ background: "none", border: "none", color: COLORS.blue, cursor: "pointer", fontSize: 13.5, fontWeight: 600, textDecoration: "underline", fontFamily: "inherit", padding: 0 }}>
          {t.another}
        </button>
        <a href="#faq" style={{ color: COLORS.blue, fontWeight: 600 }}>{t.troubleshoot}</a>
      </p>
    </div>
  );
}

/** Under a live /serp-checker result: tracking is offered only here, after the result. */
function CheckerFooter({ phase, onReset }: { phase: DonePhase; onReset: () => void }) {
  const { keyword, domain, result } = phase;
  return (
    <>
      <MapsSuggestion keyword={keyword} domain={domain || "your site"} country={result.country} />
      {domain ? (
        // Keyword, website, country and device go to sign-up only when the visitor clicks.
        <TrackKeyword domain={domain} keyword={keyword} country={result.country} device={result.device} />
      ) : (
        <p style={{ margin: "0 0 12px" }}>
          <a
            href="/rank-tracker"
            onClick={() => track("serp_tracker_click", { placement: "result" })}
            style={{ color: COLORS.blue, fontWeight: 600, fontSize: 15 }}
          >
            Track this keyword →
          </a>
        </p>
      )}
      <p style={{ margin: 0, fontSize: 13.5, color: COLORS.gray }}>
        <a href="/website-ranking-checker" style={{ color: COLORS.blue, fontWeight: 600 }}>Find the position of one website</a>.{" "}
        Want a broader look at the sites above you? Open{" "}
        <a href="/competitor-analysis" style={{ color: COLORS.blue, fontWeight: 600 }}>Competitor Analysis</a>.{" "}
        <button
          type="button"
          onClick={onReset}
          style={{ background: "none", border: "none", color: COLORS.blue, cursor: "pointer", fontSize: 13.5, fontWeight: 600, textDecoration: "underline", fontFamily: "inherit", padding: 0 }}
        >
          Check another keyword
        </button>
      </p>
    </>
  );
}

// ── Results-panel sub-parts ──────────────────────────────────────────────────

/** For a local keyword ("dentist in Mumbai", "near me"), point at the Maps pack too. */
function MapsSuggestion({ keyword, domain, country }: { keyword: string; domain: string; country: string }) {
  const term = localIntent(keyword);
  if (!term) return null;
  const why = isCity(term)
    ? `Searches in ${term.replace(/\b\w/g, (c) => c.toUpperCase())} show a Google Maps pack, often above these results. See where ${domain} ranks on the map.`
    : `“${term}” searches show a Google Maps pack first. See where ${domain} ranks on the map.`;
  return (
    <a
      href="/google-maps-rank-tracker"
      className="fs-maps-suggest"
      onClick={() => track("serp_maps_suggestion_click", { keyword, country, term })}
    >
      <span className="fs-maps-suggest-icon">
        <MapPinIcon size={20} />
      </span>
      <span className="fs-maps-suggest-text">
        <span className="fs-maps-suggest-title">Local search? Check your Google Maps ranking</span>
        <span className="fs-maps-suggest-why">{why}</span>
      </span>
      <span className="fs-maps-suggest-btn">Check Maps ranking &rarr;</span>
    </a>
  );
}

function StatTile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "11px 13px", background: "#fff" }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.black, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {children}
      </div>
    </div>
  );
}

/** One SERP row: display rank + title link + green URL breadcrumb. */
function ResultRow({ row, rank, own }: { row: Competitor; rank: number; own: boolean }) {
  return (
    <div
      className="fs-serp-result-row"
      style={{
        display: "flex",
        gap: 14,
        alignItems: "flex-start",
        padding: "8px 12px",
        borderRadius: 10,
        background: own ? COLORS.blueBg : "transparent",
        border: `1px solid ${own ? COLORS.blue : "transparent"}`,
      }}
    >
      <span style={{ flexShrink: 0, width: 20, textAlign: "center", fontSize: 14, fontWeight: 700, color: own ? COLORS.blue : COLORS.subtle, lineHeight: "20px" }}>
        {rank}
      </span>
      <div style={{ minWidth: 0 }}>
        <a
          href={row.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 15, fontWeight: 600, color: COLORS.black, textDecoration: "none", lineHeight: 1.3 }}
        >
          {row.title || row.domain}
          {own && (
            <span
              style={{
                marginLeft: 8,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                color: "#fff",
                background: COLORS.blue,
                padding: "2px 7px",
                borderRadius: 100,
                verticalAlign: "middle",
              }}
            >
              Your site
            </span>
          )}
        </a>
        <div style={{ marginTop: 2, fontSize: 13, color: COLORS.green, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {breadcrumb(row.url)}
        </div>
      </div>
    </div>
  );
}

const hintStyle: React.CSSProperties = {
  display: "block",
  marginTop: 6,
  fontSize: 12.5,
  lineHeight: 1.4,
  color: COLORS.subtle,
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: COLORS.gray,
  letterSpacing: ".08em",
  textTransform: "uppercase",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  marginTop: 6,
  padding: "12px 14px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: 10,
  fontSize: 15,
  outline: "none",
  fontFamily: "inherit",
  color: COLORS.black,
};
