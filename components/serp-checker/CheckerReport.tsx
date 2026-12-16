"use client";

import { useEffect, useState, type ReactNode } from "react";
import { COLORS } from "@/components/site/constants";
import { countryName } from "@/components/site/locations";
import { track } from "@/lib/analytics";

/**
 * /serp-checker's results layout (redline page 8): search context, one tab per
 * keyword, best matching position, detected SERP features, then every organic
 * row returned. The sample report and a live check render through the same
 * component, so the sample shows exactly what a check returns.
 */

export type ReportRow = { position: number; title: string; url: string; snippet?: string };

/** Detected SERP features. null = the source didn't say ("Unavailable"). */
export type ReportFeatures = string[] | null;

export type ReportKeyword = { keyword: string; rows: ReportRow[]; features: ReportFeatures; difficulty?: number | null };

/** "https://www.a.com/x" or "a.com" → "a.com"; "" when it isn't a host. */
export function normalizeHost(raw: string): string {
  const s = raw.trim().toLowerCase();
  if (!s) return "";
  try {
    return new URL(s.includes("://") ? s : `https://${s}`).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Same host or a subdomain of it, at a dot boundary: "notstride.example" never matches "stride.example". */
export function hostMatches(url: string, target: string): boolean {
  const host = normalizeHost(url);
  return !!target && !!host && (host === target || host.endsWith(`.${target}`));
}

/** Backend `serpFeatures` → the labels shown under "Detected features". */
export function featureLabels(f: Record<string, unknown> | null | undefined): ReportFeatures {
  if (!f) return null;
  const out: string[] = [];
  if (f.aiOverview || (f.aiOverviewData as { present?: boolean } | undefined)?.present) out.push("AI Overview");
  if (f.featuredSnippet) out.push("Featured snippet");
  if (Array.isArray(f.peopleAlsoAsk) && f.peopleAlsoAsk.length) out.push("People also ask");
  if (f.localPack) out.push("Local pack");
  if (f.imagePack) out.push("Images");
  if (f.videoPack) out.push("Video");
  return out;
}

function formatUtc(iso: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "";
  const date = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" });
  return `${date}, ${time} UTC`;
}

function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

const PAGE = 5;

export function CheckerReport({
  sample = false,
  keywords,
  country,
  device,
  checkedAt,
  domain = "",
  competitor = "",
  footer,
}: {
  sample?: boolean;
  keywords: ReportKeyword[];
  country: string;
  device: "desktop" | "mobile";
  checkedAt: string;
  domain?: string;
  competitor?: string;
  footer?: ReactNode;
}) {
  const [tab, setTab] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const current = keywords[tab] ?? keywords[0];
  const own = normalizeHost(domain);
  const rival = normalizeHost(competitor);
  const ownMatches = current.rows.filter((r) => hostMatches(r.url, own));
  const rivalMatches = current.rows.filter((r) => hostMatches(r.url, rival) && !hostMatches(r.url, own));
  const visible = showAll ? current.rows : current.rows.slice(0, PAGE);
  const checked = current.rows.length;
  const noMatch = checked >= 100 ? "No match in the top 100" : `No match among ${checked} results returned`;

  return (
    <div className="fs-serp-card" style={{ position: "relative", background: "#fff", borderRadius: 20, padding: 22, boxShadow: "0 20px 60px rgba(0,0,0,.18)", textAlign: "left" }}>
      <p style={{ margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: sample ? COLORS.green : COLORS.blue }}>
        {sample ? "Sample report / Demo data" : "Live result"}
      </p>
      <h3 style={{ margin: "6px 0 4px", fontSize: 22, fontWeight: 700, color: COLORS.black, letterSpacing: "-.3px" }}>{current.keyword}</h3>
      <p style={{ margin: "0 0 14px", fontSize: 13, color: COLORS.subtle }}>
        {countryName(country)} / {device === "mobile" ? "Mobile" : "Desktop"} / {formatUtc(checkedAt)}
        {current.difficulty != null && <> / Keyword difficulty {current.difficulty}/100</>}
      </p>

      {keywords.length > 1 && (
        <div role="tablist" aria-label="Keywords" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          {keywords.map((k, i) => (
            <button
              key={k.keyword}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => {
                setTab(i);
                setShowAll(false);
              }}
              style={{
                border: "none",
                borderRadius: 8,
                padding: "8px 14px",
                fontSize: 13.5,
                fontWeight: 600,
                fontFamily: "inherit",
                cursor: "pointer",
                background: i === tab ? COLORS.blue : COLORS.blueBg,
                color: i === tab ? "#fff" : COLORS.black,
              }}
            >
              {k.keyword}
            </button>
          ))}
        </div>
      )}

      <div role={sample ? undefined : "status"}>
        {own ? (
          <MatchBox label="Your best position" matches={ownMatches} empty={noMatch} tone="own" />
        ) : (
          <p style={{ margin: "0 0 12px", fontSize: 13.5, color: COLORS.gray }}>
            Add your website above to highlight where it ranks.
          </p>
        )}
        {rival && <MatchBox label="Competitor’s best position" matches={rivalMatches} empty={noMatch} tone="rival" />}
      </div>

      <p style={{ margin: "4px 0 12px", fontSize: 13.5, color: COLORS.gray }}>
        <strong style={{ color: COLORS.black }}>Detected features</strong>{"  "}
        {current.features === null ? "Unavailable for this check" : current.features.length ? current.features.join(" • ") : "None detected"}
      </p>

      {checked === 0 ? (
        <p style={{ fontSize: 14, color: COLORS.gray, margin: "0 0 12px" }}>No organic results were returned for this search.</p>
      ) : (
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          {visible.map((r) => {
            const mine = hostMatches(r.url, own);
            const theirs = !mine && hostMatches(r.url, rival);
            return (
              <li
                key={`${r.position}-${r.url}`}
                style={{
                  display: "flex",
                  gap: 14,
                  padding: "8px 12px",
                  borderRadius: 10,
                  background: mine ? COLORS.blueBg : theirs ? COLORS.amberBg : "transparent",
                  border: `1px solid ${mine ? COLORS.blue : theirs ? COLORS.amber : "transparent"}`,
                }}
              >
                <span style={{ flexShrink: 0, width: 24, textAlign: "center", fontSize: 14, fontWeight: 700, color: COLORS.black, lineHeight: "20px" }}>
                  <span className="sr-only">Position </span>
                  {r.position}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.black, lineHeight: 1.3 }}>
                    {sample ? (
                      r.title
                    ) : (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                        {r.title || displayUrl(r.url)}
                      </a>
                    )}
                    {mine && <Badge bg={COLORS.blue}>Your site</Badge>}
                    {theirs && <Badge bg={COLORS.amberText}>Competitor</Badge>}
                  </div>
                  <div style={{ marginTop: 2, fontSize: 13, color: COLORS.green, overflowWrap: "anywhere" }}>{displayUrl(r.url)}</div>
                  {r.snippet && <p style={{ margin: "3px 0 0", fontSize: 13, lineHeight: 1.45, color: COLORS.gray }}>{r.snippet}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {checked > PAGE && (
        <p style={{ margin: "10px 0 0" }}>
          <button type="button" onClick={() => setShowAll((v) => !v)} style={linkBtn}>
            {showAll ? `Show the first ${PAGE} results` : `Show all ${checked} results`}
          </button>
        </p>
      )}

      {footer && <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${COLORS.border}` }}>{footer}</div>}
    </div>
  );
}

function MatchBox({ label, matches, empty, tone }: { label: string; matches: ReportRow[]; empty: string; tone: "own" | "rival" }) {
  const color = tone === "own" ? COLORS.green : COLORS.amberText;
  const best = matches[0];
  return (
    <div style={{ margin: "0 0 12px", padding: "12px 16px", borderRadius: 12, background: tone === "own" ? "#e6f6ef" : COLORS.amberBg }}>
      <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color }}>
        {label} {best ? `#${best.position}` : `— ${empty}`}
      </p>
      {matches.map((m) => (
        <p key={m.url} style={{ margin: "2px 0 0", fontSize: 13, color, overflowWrap: "anywhere" }}>
          #{m.position} {displayUrl(m.url)}
        </p>
      ))}
    </div>
  );
}

function Badge({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#fff", background: bg, padding: "2px 7px", borderRadius: 100, verticalAlign: "middle" }}>
      {children}
    </span>
  );
}

const linkBtn: React.CSSProperties = {
  background: "none",
  border: "none",
  padding: 0,
  color: COLORS.blue,
  fontSize: 14,
  fontWeight: 600,
  fontFamily: "inherit",
  cursor: "pointer",
  textDecoration: "underline",
};

// ─── Sample report (#sample) ─────────────────────────────────────────────────
// Fixed, fictional data on .example domains. Costs no check, and its events are
// kept apart from real checks (serp_sample_opened).

const row = (position: number, title: string, url: string, snippet: string): ReportRow => ({ position, title, url, snippet });

const SAMPLE_KEYWORDS: ReportKeyword[] = [
  {
    keyword: "running shoes",
    features: ["AI Overview", "People also ask"],
    rows: [
      row(1, "Best running shoes for daily training", "https://pace.example/best-running-shoes", "Our testers ran 500 miles to pick the best daily trainers."),
      row(2, "Shop road running shoes", "https://roads.example/road-running", "Free returns on cushioned and lightweight road shoes."),
      row(3, "Running shoes for everyday miles", "https://stride.example/running-shoes", "Neutral and stability shoes for every distance."),
      row(4, "How to choose running shoes", "https://runguide.example/choose-shoes", "Fit, drop and cushioning explained."),
      row(5, "Men's running shoes", "https://sportsmart.example/men/running", "Shop the latest running shoes for men."),
      row(6, "Women's running shoes", "https://sportsmart.example/women/running", "Shop the latest running shoes for women."),
      row(7, "Running shoe reviews", "https://shoelab.example/reviews", "Lab-tested reviews of this season's shoes."),
      row(8, "Running shoes on sale", "https://outlet.example/running", "Last season's models at lower prices."),
      row(9, "Stride running shoes size guide", "https://stride.example/size-guide", "Find your size before you order."),
      row(10, "Running shoes forum", "https://runners.example/forum/shoes", "Runners share what they wear."),
    ],
  },
  {
    keyword: "trail running shoes",
    features: ["People also ask", "Images"],
    rows: [
      row(1, "Best trail running shoes", "https://trailmag.example/best-trail-shoes", "Grip, protection and comfort on rough ground."),
      row(2, "Trail running shoes", "https://pace.example/trail", "Shoes built for dirt, rock and mud."),
      row(3, "Trail vs road shoes", "https://runguide.example/trail-vs-road", "When you need a trail shoe."),
      row(4, "Waterproof trail shoes", "https://outdoor.example/waterproof-trail", "Stay dry on wet trails."),
      row(5, "Trail running shoes for women", "https://sportsmart.example/women/trail", "Shop trail shoes for women."),
      row(6, "Stride trail collection", "https://stride.example/trail", "Lugged outsoles for every terrain."),
      row(7, "Trail shoe reviews", "https://shoelab.example/trail", "Tested on real mountain routes."),
      row(8, "Ultra running shoes", "https://ultra.example/shoes", "Shoes for long days on the trail."),
      row(9, "Trail running beginners guide", "https://runners.example/trail-start", "Start running off-road."),
      row(10, "Trail shoes on sale", "https://outlet.example/trail", "Discounted trail models."),
    ],
  },
  {
    keyword: "road shoes",
    features: [],
    rows: [
      row(1, "Road shoes", "https://roads.example/shoes", "Lightweight road shoes for every runner."),
      row(2, "Best road running shoes", "https://shoelab.example/road", "Our top road picks this season."),
      row(3, "Road cycling shoes", "https://cycle.example/road-shoes", "Stiff soles for road cycling."),
      row(4, "Road shoes for beginners", "https://runguide.example/road-beginners", "What to look for in your first pair."),
      row(5, "Racing flats", "https://pace.example/racing", "Fast shoes for race day."),
      row(6, "Road shoes for men", "https://sportsmart.example/men/road", "Shop road shoes for men."),
      row(7, "Road shoes for women", "https://sportsmart.example/women/road", "Shop road shoes for women."),
      row(8, "Cushioned road shoes", "https://comfort.example/road", "Max cushioning for long runs."),
      row(9, "Road shoe forum", "https://runners.example/forum/road", "Runners compare road shoes."),
      row(10, "Road shoes outlet", "https://outlet.example/road", "Last season's road shoes."),
    ],
  },
];

/** The labelled sample under the form. Collapsed to a preview until "Open sample report" (or #sample). */
export function SampleReport() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#sample") setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (open) track("serp_sample_opened", { page: "/serp-checker" });
  }, [open]);

  const preview: ReportKeyword[] = [{ ...SAMPLE_KEYWORDS[0], rows: SAMPLE_KEYWORDS[0].rows.slice(0, 3) }];

  return (
    <div id="sample" style={{ maxWidth: 920, margin: "24px auto 0", scrollMarginTop: 90 }}>
      <CheckerReport
        sample
        keywords={open ? SAMPLE_KEYWORDS : preview}
        country="us"
        device="mobile"
        checkedAt="2026-12-15T14:20:00Z"
        domain="stride.example"
        footer={
          open ? (
            <p style={{ margin: 0, fontSize: 13.5, color: COLORS.gray }}>
              This is fictional demo data and uses none of your free checks.{" "}
              <a href="#checker" style={{ color: COLORS.blue, fontWeight: 600 }}>Run your own check</a> or{" "}
              <a href="/rank-tracker" onClick={() => track("serp_tracker_click", { placement: "sample" })} style={{ color: COLORS.blue, fontWeight: 600 }}>
                track this keyword
              </a>
              .
            </p>
          ) : (
            <button type="button" onClick={() => setOpen(true)} aria-expanded={false} style={linkBtn}>
              Open sample report
            </button>
          )
        }
      />
    </div>
  );
}
