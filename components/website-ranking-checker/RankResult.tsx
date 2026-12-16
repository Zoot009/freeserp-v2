"use client";

import { useState, type ReactNode } from "react";
import { COLORS } from "@/components/site/constants";
import { countryName } from "@/components/site/locations";
import { hostMatches, normalizeHost } from "@/components/serp-checker/CheckerReport";

/**
 * One website's Google position (redline page 11): context, position and the
 * ranking URL, then "Your page and the results above it". The example under
 * the hero and a live check render through this same component.
 */
export type RankRow = { position: number; title?: string; url: string };

const short = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

function formatUtc(iso: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "";
  const date = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" });
  return `${date}, ${time} UTC`;
}

export function RankResult({
  live = false,
  keyword,
  domain,
  country,
  device,
  checkedAt,
  rows,
  checked,
  footer,
}: {
  live?: boolean;
  keyword: string;
  domain: string;
  country: string;
  device: "desktop" | "mobile";
  checkedAt: string;
  /** Organic rows, in order, from position 1. */
  rows: RankRow[];
  /** How many organic results were checked. */
  checked: number;
  footer?: ReactNode;
}) {
  const [showAll, setShowAll] = useState(false);
  const host = normalizeHost(domain);
  const matches = rows.filter((r) => hostMatches(r.url, host));
  const best = matches[0];
  const above = best ? rows.filter((r) => r.position < best.position) : [];
  const visibleAbove = showAll ? above : above.slice(-2);
  const noMatch = checked >= 100 ? "No match in the top 100" : `No match among the ${checked} results returned`;

  return (
    <div className="fs-serp-card" style={{ position: "relative", background: "#fff", borderRadius: 20, padding: 22, boxShadow: "0 20px 60px rgba(0,0,0,.12)", textAlign: "left", border: `1px solid ${COLORS.border}` }}>
      <p style={{ margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: live ? COLORS.blue : COLORS.green }}>
        {live ? "Live result" : "Example result / Fictional data"}
      </p>
      <h3 style={{ margin: "6px 0 4px", fontSize: 22, fontWeight: 700, color: COLORS.black }}>{keyword}</h3>
      <p style={{ margin: "0 0 14px", fontSize: 13, color: COLORS.subtle }}>
        Google / {countryName(country)} / {device === "mobile" ? "Mobile" : "Desktop"} / {formatUtc(checkedAt)}
      </p>

      {best ? (
        <div style={{ display: "grid", gridTemplateColumns: "minmax(120px, 180px) 1fr", gap: 12 }} className="fs-rank-boxes">
          <div style={{ background: COLORS.softGray, borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em" }}>Position</div>
            <div style={{ fontSize: 40, fontWeight: 700, color: COLORS.blue, lineHeight: 1.1 }}>#{best.position}</div>
          </div>
          <div style={{ background: COLORS.softGray, borderRadius: 12, padding: 16, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em" }}>Ranking URL</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4, overflowWrap: "anywhere" }}>
              {live ? (
                <a href={best.url} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.black }}>{short(best.url)}</a>
              ) : (
                short(best.url)
              )}
            </div>
            <div style={{ fontSize: 13, color: COLORS.gray, marginTop: 4 }}>
              {best.position === 1 ? "No organic results ahead of you" : `${best.position - 1} organic result${best.position === 2 ? "" : "s"} ahead of you`}
            </div>
            {matches.length > 1 && (
              <div style={{ fontSize: 13, color: COLORS.gray, marginTop: 4 }}>
                Also ranks: {matches.slice(1).map((m) => `#${m.position} ${short(m.url)}`).join(", ")}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ background: COLORS.softGray, borderRadius: 12, padding: 16 }}>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{noMatch}</p>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: COLORS.gray }}>
            The page may rank lower, or the domain may differ from the one Google shows.{" "}
            <a href="#troubleshooting" style={{ color: COLORS.blue, fontWeight: 600 }}>Troubleshooting</a>
          </p>
        </div>
      )}

      {best && (
        <>
          <h4 style={{ margin: "18px 0 8px", fontSize: 14, fontWeight: 700 }}>Your page and the results above it</h4>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
            {[...visibleAbove, best].map((r) => {
              const own = r === best;
              return (
                <li key={`${r.position}-${r.url}`} style={{ display: "flex", gap: 14, padding: "9px 14px", fontSize: 14, borderTop: `1px solid ${COLORS.border}`, background: own ? COLORS.blueBg : "#fff" }}>
                  <span style={{ width: 28, flexShrink: 0, fontWeight: 700, color: own ? COLORS.blue : COLORS.black }}>#{r.position}</span>
                  <span style={{ minWidth: 0, overflowWrap: "anywhere", color: own ? COLORS.blue : COLORS.black }}>
                    {short(r.url)}
                    {own && <strong> • Your site</strong>}
                  </span>
                </li>
              );
            })}
          </ol>
        </>
      )}

      <p style={{ margin: "12px 0 0", display: "flex", gap: 18, flexWrap: "wrap", fontSize: 14 }}>
        {above.length > 2 && (
          <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} style={{ background: "none", border: "none", padding: 0, color: COLORS.blue, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>
            {showAll ? "Show fewer" : `Show all ${above.length} pages above you`}
          </button>
        )}
        <a href="/serp-checker" style={{ color: COLORS.blue, fontWeight: 600 }}>View the full SERP</a>
      </p>

      {footer && <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${COLORS.border}` }}>{footer}</div>}
    </div>
  );
}

// Fixed example on .example domains (redline page 11). Uses no check.
const EXAMPLE_ROWS: RankRow[] = [
  { position: 1, url: "https://trailgear.example/rain-jackets" },
  { position: 2, url: "https://outdoorreviewlab.example/best-rain-jackets" },
  { position: 3, url: "https://peakwear.example/mens/waterproof-jackets" },
  { position: 4, url: "https://summitsupply.example/c/rain-jackets" },
  { position: 5, url: "https://trail.example/jackets" },
  { position: 6, url: "https://hike.example/rainwear" },
  { position: 7, url: "https://shop.example/collections/rain-jackets" },
];

export function ExampleRankResult() {
  return (
    <RankResult
      keyword="waterproof rain jacket"
      domain="shop.example"
      country="us"
      device="desktop"
      checkedAt="2026-12-15T10:30:00Z"
      rows={EXAMPLE_ROWS}
      checked={10}
    />
  );
}
