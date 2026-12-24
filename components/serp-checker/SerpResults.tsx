"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BACKEND_URL, COLORS } from "@/components/site/constants";
import { POPULAR_LOCATIONS, OTHER_LOCATIONS, flagFor, countryName } from "@/components/site/locations";
import { LockIcon } from "@/components/site/icons";
import { pushDataLayer } from "@/lib/gtm";
import { useAppUrl } from "@/lib/useAppUrl";
import { useSession } from "@/lib/useSession";
import { track } from "@/lib/analytics";
import { getTurnstileToken, turnstileHeaders } from "@/lib/turnstile";
import { TrackKeyword } from "./TrackKeyword";
import { GUEST_CHECKS_PER_DAY } from "./data";
import { hostMatches, normalizeHost } from "./CheckerReport";
import { celebrate } from "@/components/site/Christmas";
import { CHECK_TIMEOUT_MS, MapsSuggestion, looksLikeUrl, readQuota, resetIn, timeAgo } from "./SerpForm";

/**
 * /serp-check: the results page the SERP checker, rank tracker and website
 * ranking checker forms send a visitor to. It runs the check from the URL,
 * shows a skeleton meanwhile, then the organic results as a table.
 */

type Device = "desktop" | "mobile";
export type CheckQuery = { keyword: string; country: string; device: Device; domain: string; from: string };

type Row = { position: number; title: string; url: string };
// remaining: free checks left today, from the RateLimit header (absent when the server sent none).
type Result = { rows: Row[]; country: string; device: Device; checkedAt: string; remaining?: number };

type State =
  | { kind: "loading" }
  | { kind: "done"; result: Result }
  | { kind: "ratelimit"; resetSecs: number | null }
  | { kind: "error"; message: string };

export function serpCheckHref(q: CheckQuery): string {
  const p = new URLSearchParams({ keyword: q.keyword, country: q.country, device: q.device });
  if (q.domain) p.set("domain", q.domain);
  p.set("from", q.from);
  return `/serp-check?${p}`;
}

const display = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

export function SerpResults({ q }: { q: CheckQuery }) {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  const tool = q.from.includes("rank-tracker") ? "tracker" : q.from.includes("website-ranking") ? "website" : "checker";
  // A reload or Back shows the same result instead of spending another free check.
  const cacheKey = `fs-serp:${q.keyword}|${q.country}|${q.device}|${q.domain}`;

  useEffect(() => {
    if (!q.keyword) return;
    let current = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CHECK_TIMEOUT_MS);
    const fail = (status: number) => {
      if (tool === "website") track("website_rank_check_error", { country: q.country, device: q.device, status });
      setState({ kind: "error", message: status === 403 ? "We couldn't verify you're human. Please try again." : "Results couldn't load. Try again." });
    };

    (async () => {
      const cached = attempt === 0 && sessionStorage.getItem(cacheKey);
      if (cached) return setState({ kind: "done", result: JSON.parse(cached) as Result });
      try {
        const token = await getTurnstileToken();
        const res = await fetch(`${BACKEND_URL}/api/check`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...turnstileHeaders(token) },
          body: JSON.stringify({ keyword: q.keyword, domain: q.domain || undefined, country: q.country, device: q.device }),
          signal: controller.signal,
        });
        if (!current) return;
        if (res.status === 429) {
          track(tool === "tracker" ? "rank_tracker_quota_blocked" : tool === "website" ? "website_rank_quota_blocked" : "serp_quota_blocked", { country: q.country, device: q.device });
          setState({ kind: "ratelimit", resetSecs: readQuota(res)?.resetSecs ?? null });
          return;
        }
        if (!res.ok) return fail(res.status);
        const data = (await res.json()) as {
          position?: number | null;
          results?: { position: number; url: string; title: string }[];
          country?: string;
          device?: Device;
          checkedAt?: string;
        };
        if (!current) return;
        // Google's absolute positions count AI Overview, PAA… as slots; number organic results 1, 2, 3.
        const result: Result = {
          rows: (data.results ?? []).map((r, i) => ({ position: i + 1, url: r.url, title: r.title })),
          country: data.country ?? q.country,
          device: data.device ?? q.device,
          checkedAt: data.checkedAt ?? new Date().toISOString(),
          remaining: readQuota(res)?.remaining,
        };
        sessionStorage.setItem(cacheKey, JSON.stringify(result));
        setState({ kind: "done", result });
        // Christmas: confetti for a fresh SERP checker result (not a cached reload or Back).
        if (tool === "checker" && result.rows.length) celebrate(`Unwrapped! Google’s top ${result.rows.length} for “${q.keyword}”.`);

        const found = data.position != null;
        pushDataLayer({ event: "serp_check_completed" });
        track("serp_checker_used", { keyword: q.keyword, domain: q.domain, country: q.country, device: q.device, tool: q.from });
        if (tool === "tracker") track("rank_tracker_guest_check", { found, country: q.country, device: q.device });
        if (tool === "website") track(found ? "website_rank_check_completed" : "website_rank_no_match", { country: q.country, device: q.device });
      } catch {
        if (current) fail(0);
      } finally {
        clearTimeout(timeout);
      }
    })();

    return () => {
      current = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, [q.keyword, q.country, q.device, q.domain, q.from, tool, cacheKey, attempt]);

  const retry = () => {
    sessionStorage.removeItem(cacheKey);
    setState({ kind: "loading" });
    setAttempt((a) => a + 1);
  };

  return (
    <>
      <SearchesLeft remaining={state.kind === "done" ? state.result.remaining : state.kind === "ratelimit" ? 0 : undefined} />
      <LookupForm q={q} />
      {!q.keyword ? (
        <p style={{ marginTop: 28, fontSize: 15, color: COLORS.gray }}>Enter a keyword above to see who ranks on Google.</p>
      ) : state.kind === "loading" ? (
        <ResultsSkeleton keyword={q.keyword} />
      ) : state.kind === "done" ? (
        <Results q={q} result={state.result} />
      ) : (
        <div role="alert" style={{ marginTop: 28, padding: "16px 20px", borderRadius: 14, background: "#fff", border: `1px solid ${state.kind === "error" ? COLORS.red : COLORS.border}`, fontSize: 14.5, lineHeight: 1.55 }}>
          {state.kind === "ratelimit" ? (
            <>
              <strong>You&apos;ve used today&apos;s free checks.</strong> They reset {resetIn(state.resetSecs ?? 0)}. Meanwhile,{" "}
              <a href="/rank-tracker" style={{ color: COLORS.blue, fontWeight: 600 }}>track rankings over time</a>.
            </>
          ) : (
            <span style={{ color: COLORS.red }}>
              {state.message}{" "}
              <button type="button" onClick={retry} style={{ ...linkBtn, color: COLORS.red }}>Try again</button>
            </span>
          )}
        </div>
      )}
    </>
  );
}

/**
 * Full-width bar under the nav, shown from the first paint: the daily allowance
 * until a check reports how many are left, then that count. Sign Up (dashboard
 * when signed in: /api/check limits them too).
 */
export function SearchesLeft({ remaining }: { remaining?: number }) {
  const appUrl = useAppUrl();
  const { authed } = useSession();
  return (
    <div style={{ margin: "-24px -20px 24px", padding: "8px 20px", background: COLORS.amber, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "6px 12px", fontSize: 15, color: COLORS.black, textAlign: "center" }}>
      <span>
        <strong>{remaining == null ? `${GUEST_CHECKS_PER_DAY} free searches a day` : `${remaining} search${remaining === 1 ? "" : "es"} left`}</strong> · Get unlimited checks and daily SERP tracking
      </span>
      <a href={appUrl(authed ? "/dashboard" : "/signup")} onClick={() => track("serp_tracker_click", { placement: "searches_left_bar" })} style={{ padding: "6px 12px", borderRadius: 8, background: "#fff", color: COLORS.black, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
        {authed ? "Go to dashboard" : "Sign Up"}
      </a>
    </div>
  );
}

/** The search bar on top: keyword, country, device, optional website, Look Up. */
function LookupForm({ q }: { q: CheckQuery }) {
  const router = useRouter();
  const [keyword, setKeyword] = useState(q.keyword);
  const [country, setCountry] = useState(q.country);
  const [device, setDevice] = useState<Device>(q.device);
  const [domain, setDomain] = useState(q.domain);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const kw = keyword.trim();
    if (!kw) return setError("Enter a keyword to check.");
    if (looksLikeUrl(kw)) return setError("That's a website. Put it under Your website, and type what people search for here.");
    setError("");
    router.push(serpCheckHref({ keyword: kw, country, device, domain: domain.trim(), from: q.from }));
  };

  return (
    <form onSubmit={submit} noValidate style={{ background: "#fff", borderRadius: 14, padding: 16, border: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label style={{ ...fieldWrap, flex: "2 1 280px" }}>
          <SearchIcon />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Enter a keyword"
            aria-label="Keyword"
            aria-invalid={!!error || undefined}
            style={bareInput}
          />
        </label>
        <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country" style={{ ...fieldWrap, ...selectStyle, flex: "1 1 180px" }}>
          <optgroup label="Popular">
            {POPULAR_LOCATIONS.map((l) => (
              <option key={`p-${l.code}`} value={l.code}>{flagFor(l.code)} {l.name}</option>
            ))}
          </optgroup>
          <optgroup label="All countries">
            {OTHER_LOCATIONS.map((l) => (
              <option key={l.code} value={l.code}>{flagFor(l.code)} {l.name}</option>
            ))}
          </optgroup>
        </select>
        <select value={device} onChange={(e) => setDevice(e.target.value as Device)} aria-label="Device" style={{ ...fieldWrap, ...selectStyle, flex: "1 1 140px" }}>
          <option value="desktop">Desktop</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="Your website (optional), e.g. example.com"
          aria-label="Your website (optional)"
          style={{ ...bareInput, ...fieldWrap, flex: "1 1 280px", padding: "0 14px" }}
        />
        <button type="submit" style={{ flex: "0 0 auto", minWidth: 140, height: 46, border: "none", borderRadius: 10, background: COLORS.blue, color: "#fff", fontSize: 15, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>
          Look Up
        </button>
      </div>
      {error && <p role="alert" style={{ margin: 0, fontSize: 13, color: COLORS.red }}>{error}</p>}
    </form>
  );
}

function Results({ q, result }: { q: CheckQuery; result: Result }) {
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);
  const own = normalizeHost(q.domain);
  const best = own ? result.rows.find((r) => hostMatches(r.url, own)) : undefined;
  const needle = filter.trim().toLowerCase();
  const rows = needle ? result.rows.filter((r) => r.url.toLowerCase().includes(needle) || r.title.toLowerCase().includes(needle)) : result.rows;
  const gl = result.country === "uk" ? "gb" : result.country;
  const googleUrl = `https://www.google.com/search?${new URLSearchParams({ q: q.keyword, gl, hl: "en" })}`;

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: `Google results for “${q.keyword}”`, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ marginTop: 28 }}>
      <h1 style={{ margin: 0, fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-.5px", color: COLORS.black }}>
        Results for &ldquo;{q.keyword}&rdquo;
      </h1>
      <p style={{ margin: "8px 0 0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, fontSize: 14, color: COLORS.gray }}>
        <span style={metaItem}><DeviceIcon device={result.device} /> {result.device === "mobile" ? "Mobile" : "Desktop"}</span>
        <span style={metaItem}>{flagFor(result.country)} {countryName(result.country)} (en)</span>
        <span>Last updated {timeAgo(result.checkedAt) === "just now" ? "a few seconds ago" : timeAgo(result.checkedAt)}</span>
      </p>

      {own && (
        <div role="status" style={{ marginTop: 18, padding: "14px 18px", borderRadius: 12, background: best ? "#e6f6ef" : "#fff", border: `1px solid ${best ? COLORS.green : COLORS.border}` }}>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: best ? COLORS.green : COLORS.black }}>
            {best ? `${own} ranks #${best.position}` : `${own} isn't in the top ${result.rows.length} results`}
          </p>
          {best && <p style={{ margin: "2px 0 0", fontSize: 13.5, color: COLORS.gray, overflowWrap: "anywhere" }}>{display(best.url)}</p>}
        </div>
      )}

      <div style={{ marginTop: 18, background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between", padding: 14, borderBottom: `1px solid ${COLORS.border}` }}>
          <label style={{ ...fieldWrap, flex: "1 1 220px", maxWidth: 340, height: 40 }}>
            <SearchIcon />
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search for URL" aria-label="Search for URL" style={bareInput} />
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            <a href={googleUrl} target="_blank" rel="noopener noreferrer" style={toolBtn}>View Google Page</a>
            <button type="button" onClick={share} style={toolBtn}>{copied ? "Link copied" : "Share"}</button>
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: COLORS.softGray, color: COLORS.gray, textAlign: "left" }}>
              <th scope="col" style={{ ...cell, width: "1%", whiteSpace: "nowrap", fontWeight: 600 }}>Position</th>
              <th scope="col" style={{ ...cell, fontWeight: 600 }}>Page</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={2} style={{ ...cell, color: COLORS.gray }}>
                  {result.rows.length ? "No result matches that URL." : "No organic results were returned for this search."}
                </td>
              </tr>
            ) : (
              rows.map((r) => {
                const mine = !!own && hostMatches(r.url, own);
                return (
                  <tr key={`${r.position}-${r.url}`} style={{ borderTop: `1px solid ${COLORS.border}`, background: mine ? COLORS.blueBg : undefined }}>
                    <td style={{ ...cell, fontWeight: 700, color: COLORS.black }}>{r.position}</td>
                    <td style={{ ...cell, minWidth: 0 }}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.blue, fontSize: 15, fontWeight: 500, textDecoration: "none", overflowWrap: "anywhere" }}>
                        {r.title || display(r.url)}
                      </a>
                      {mine && <span style={badge}>Your site</span>}
                      <div style={{ marginTop: 3, display: "flex", alignItems: "center", gap: 5, color: COLORS.green, fontSize: 13, overflowWrap: "anywhere" }}>
                        {r.url.startsWith("https://") && <LockIcon size={12} />}
                        {display(r.url)}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 20 }}>
        <MapsSuggestion keyword={q.keyword} domain={own || "your site"} country={result.country} />
        {own ? (
          <TrackKeyword domain={own} keyword={q.keyword} country={result.country} device={result.device} />
        ) : (
          <p style={{ margin: "0 0 12px" }}>
            <a href="/rank-tracker" onClick={() => track("serp_tracker_click", { placement: "result" })} style={{ color: COLORS.blue, fontWeight: 600, fontSize: 15 }}>
              Track this keyword →
            </a>
          </p>
        )}
        <p style={{ margin: 0, fontSize: 13.5, color: COLORS.gray }}>
          Checking it again on {result.device === "mobile" ? "desktop" : "mobile"} or in another country uses another free check.{" "}
          <a href="/competitor-analysis" style={{ color: COLORS.blue, fontWeight: 600 }}>Competitor Analysis</a> looks deeper at the sites above you.
        </p>
      </div>
    </div>
  );
}

/** Grey placeholders in the shape of the results while the check runs. */
export function ResultsSkeleton({ keyword }: { keyword?: string }) {
  return (
    <div role="status" aria-live="polite" style={{ marginTop: 28 }}>
      <span className="sr-only">Loading results</span>
      {keyword ? (
        <h1 style={{ margin: 0, fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-.5px", color: COLORS.black }}>
          Results for &ldquo;{keyword}&rdquo;
        </h1>
      ) : (
        <div className="fs-skel" style={{ width: 320, maxWidth: "80%", height: 32 }} />
      )}
      <p style={{ margin: "10px 0 0", display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: COLORS.gray }}>
        <span className="fs-spin" aria-hidden="true" />
        {keyword ? "Checking Google now… this can take 20–30 seconds." : "Loading results…"}
      </p>
      <div style={{ marginTop: 18, background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: 14, borderBottom: `1px solid ${COLORS.border}` }}>
          <div className="fs-skel" style={{ width: 260, maxWidth: "50%", height: 40 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <div className="fs-skel" style={{ width: 130, height: 40 }} />
            <div className="fs-skel" style={{ width: 70, height: 40 }} />
          </div>
        </div>
        <div style={{ background: COLORS.softGray, padding: "12px 16px", display: "flex", gap: 40, fontSize: 14, fontWeight: 600, color: COLORS.gray }}>
          <span style={{ width: 50 }}>Position</span>
          <span>Page</span>
        </div>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ display: "flex", gap: 40, padding: "14px 16px", borderTop: `1px solid ${COLORS.border}` }}>
            <div className="fs-skel" style={{ width: 22, height: 18, flexShrink: 0, marginLeft: 4, marginRight: 24 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="fs-skel" style={{ width: `${55 + ((i * 17) % 35)}%`, height: 16 }} />
              <div className="fs-skel" style={{ width: `${30 + ((i * 23) % 30)}%`, height: 12, marginTop: 8 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.subtle} strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function DeviceIcon({ device }: { device: Device }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {device === "mobile" ? (
        <>
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M11 18h2" />
        </>
      ) : (
        <>
          <rect x="2" y="4" width="20" height="13" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </>
      )}
    </svg>
  );
}

const fieldWrap: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  height: 46,
  padding: "0 12px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: 10,
  background: "#fff",
  minWidth: 0,
};
const bareInput: React.CSSProperties = { flex: 1, minWidth: 0, border: "none", outline: "none", fontSize: 15, fontFamily: "inherit", color: COLORS.black, background: "transparent" };
const selectStyle: React.CSSProperties = { fontSize: 15, fontFamily: "inherit", color: COLORS.black, cursor: "pointer" };
const metaItem: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: 6 };
const cell: React.CSSProperties = { padding: "12px 16px", verticalAlign: "top" };
const toolBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  height: 40,
  padding: "0 14px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: 10,
  background: "#fff",
  color: COLORS.black,
  fontSize: 14,
  fontWeight: 600,
  fontFamily: "inherit",
  textDecoration: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const badge: React.CSSProperties = { display: "inline-block", whiteSpace: "nowrap", marginLeft: 8, fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#fff", background: COLORS.blue, padding: "2px 7px", borderRadius: 100, verticalAlign: "middle" };
const linkBtn: React.CSSProperties = { background: "none", border: "none", padding: 0, fontWeight: 700, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", fontSize: 14.5 };
