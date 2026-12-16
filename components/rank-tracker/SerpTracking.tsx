import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { RichText } from "@/components/site/RichText";
import { COLORS } from "@/components/site/constants";
import type { RankTrackerCopy } from "./copy";

const section: React.CSSProperties = { maxWidth: 1080, margin: "0 auto", padding: "100px 20px 0", scrollMarginTop: 80 };
const card: React.CSSProperties = { border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 22, height: "100%" };
const grid: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginTop: 40 };
const th: React.CSSProperties = { textAlign: "left", padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#fff", background: "#13213f" };
const td: React.CSSProperties = { padding: "14px 16px", fontSize: 14.5, lineHeight: 1.5, color: COLORS.gray, verticalAlign: "top", borderTop: `1px solid ${COLORS.border}` };
const tableWrap: React.CSSProperties = { overflowX: "auto", marginTop: 40, border: `1px solid ${COLORS.border}`, borderRadius: 16 };

/** "What does a daily rank tracker record?" */
export function SerpTracking({ s }: { s: RankTrackerCopy["serpTracking"] }) {
  return (
    <section id="serp-tracking" style={section}>
      <SectionHead title={s.title} sub={s.intro} />
      <div style={grid}>
        {s.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05}>
            <div style={card}>
              <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>{it.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** "Track rankings beyond Google Search": Bing (#bing), Maps, YouTube and AI answers, each its own measure. */
export function Platforms({ p }: { p: RankTrackerCopy["platforms"] }) {
  return (
    <section id="platforms" style={section}>
      <SectionHead title={p.title} sub={p.intro} />
      <div style={grid}>
        {p.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05}>
            <div id={it.id} style={{ ...card, scrollMarginTop: 90 }}>
              <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: COLORS.green, marginBottom: 8 }}>
                {p.paid}
              </span>
              <h3 style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>{it.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: "6px 0 10px" }}>{it.text}</p>
              <a href={it.href} style={{ color: COLORS.blue, fontWeight: 600, fontSize: 14.5 }}>{it.link} →</a>
            </div>
          </Reveal>
        ))}
      </div>
      <p style={{ maxWidth: 760, margin: "24px auto 0", fontSize: 14.5, lineHeight: 1.6, color: COLORS.gray, textAlign: "center" }}>{p.note}</p>
    </section>
  );
}

/** "What's free and when do I need a paid plan?" (#plans) */
export function Plans({ p }: { p: RankTrackerCopy["plans"] }) {
  return (
    <section id="plans" style={section}>
      <SectionHead title={p.title} sub={p.intro} />
      <Reveal>
        <div style={tableWrap}>
          <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
            <thead>
              <tr>{p.head.map((h) => <th key={h} scope="col" style={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {p.rows.map(([access, ...cells]) => (
                <tr key={access}>
                  <th scope="row" style={{ ...td, fontWeight: 600, color: COLORS.black }}>{access}</th>
                  {cells.map((cell, i) => <td key={i} style={td}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ margin: "18px 0 0", display: "flex", gap: 18, flexWrap: "wrap", fontSize: 15 }}>
          <a href="#check" style={{ color: COLORS.blue, fontWeight: 600 }}>{p.cta} →</a>
          <a href="/pricing" style={{ color: COLORS.blue, fontWeight: 600 }}>{p.compare} →</a>
        </p>
      </Reveal>
    </section>
  );
}

/** "Which free rank tracker is best for your workflow?" (#compare) */
export function Compare({ c }: { c: RankTrackerCopy["compare"] }) {
  return (
    <section id="compare" style={section}>
      <SectionHead title={c.title} sub={c.intro} />
      <Reveal>
        <div style={tableWrap}>
          <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse" }}>
            <thead>
              <tr>{c.head.map((h) => <th key={h} scope="col" style={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.tool}>
                  <th scope="row" style={{ ...td, fontWeight: 600 }}>
                    <a href={r.href} rel={r.href.startsWith("https://freeserp.com") ? undefined : "noopener"} style={{ color: COLORS.blue }}>{r.tool}</a>
                  </th>
                  {r.cells.map((cell, i) => <td key={i} style={td}><RichText text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13, color: COLORS.subtle }}>{c.reviewed}</p>
      </Reveal>
    </section>
  );
}

/** "Guides to understanding your rankings": three blog guides before the FAQ. */
export function Guides({ g }: { g: RankTrackerCopy["guides"] }) {
  return (
    <section id="guides" style={section}>
      <SectionHead title={g.title} />
      <div style={grid}>
        {g.items.map((it, i) => (
          <Reveal key={it.href} delay={i * 0.05}>
            <a href={it.href} style={{ ...card, display: "block", textDecoration: "none", background: COLORS.blueBg, borderColor: COLORS.blueBg }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.blue, margin: 0 }}>{it.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>{it.text}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
