import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { RichText } from "@/components/site/RichText";
import { COLORS } from "@/components/site/constants";
import { CTR_BENCHMARK, RANK_MEANINGS, SPECS, TROUBLESHOOT } from "./data";
import { FocusCheckLink } from "./FocusCheckLink";

const section: React.CSSProperties = { maxWidth: 1080, margin: "0 auto", padding: "80px 20px 0", scrollMarginTop: 80 };
const th: React.CSSProperties = { textAlign: "left", padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#fff", background: "#13213f" };
const td: React.CSSProperties = { padding: "14px 16px", fontSize: 14.5, lineHeight: 1.5, color: COLORS.gray, verticalAlign: "top", borderTop: `1px solid ${COLORS.border}` };

/** "Website ranking checker specifications" — below the example result. */
export function Specs() {
  return (
    <section id="specifications" style={{ ...section, paddingTop: 0 }}>
      <SectionHead title="Website ranking checker specifications" />
      <Reveal>
        <div style={{ overflowX: "auto", marginTop: 32, border: `1px solid ${COLORS.border}`, borderRadius: 16 }}>
          <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Item</th>
                <th scope="col" style={th}>What you get</th>
              </tr>
            </thead>
            <tbody>
              {SPECS.map(([item, text]) => (
                <tr key={item}>
                  <th scope="row" style={{ ...td, fontWeight: 600, color: COLORS.black, width: "28%" }}>{item}</th>
                  <td style={td}>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}

/** "Why does my ranking look different on Google?" (#troubleshooting) */
export function Troubleshoot() {
  return (
    <section id="troubleshooting" style={section}>
      <SectionHead tag="Troubleshooting" title="Why does my ranking look different on Google?" sub={TROUBLESHOOT.intro} />
      <ol style={{ listStyle: "none", padding: 0, margin: "36px auto 0", maxWidth: 820, display: "grid", gap: 14 }}>
        {TROUBLESHOOT.steps.map((step, i) => (
          <li key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 100, background: COLORS.blue, color: "#fff", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p style={{ margin: "5px 0 0", fontSize: 16, lineHeight: 1.6, color: COLORS.gray }}>
              <RichText text={step} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** "What does website ranking mean?" — three measurements, then the CTR benchmark. */
export function RankMeanings() {
  const max = Math.max(...CTR_BENCHMARK.rows.map((r) => r.pct));
  return (
    <section id="ranking-meaning" style={section}>
      <SectionHead
        title="What does website ranking mean?"
        sub="“Ranking” can mean three different things. Ranking #7 for one query says nothing about the site’s overall traffic."
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 36 }}>
        {RANK_MEANINGS.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.05}>
            <div style={{ background: COLORS.blueBg, borderRadius: 14, padding: 22, height: "100%" }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{m.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: COLORS.gray, margin: "8px 0 12px" }}>{m.text}</p>
              <a
                href={m.href}
                {...(m.href.startsWith("http") ? { rel: "noopener", target: "_blank" } : {})}
                style={{ color: COLORS.blue, fontWeight: 600, fontSize: 14.5 }}
              >
                {m.link} →
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div style={{ marginTop: 48 }}>
          <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>Historical mobile CTR by organic position</h3>
          <div className="fs-row" style={{ display: "flex", gap: 32, flexWrap: "wrap", marginTop: 16, alignItems: "flex-start" }}>
            <table style={{ flex: "1 1 320px", borderCollapse: "collapse" }}>
              <caption className="sr-only">Benchmark click-through rate by organic position, mobile, 2020</caption>
              <tbody>
                {CTR_BENCHMARK.rows.map((r) => (
                  <tr key={r.pos}>
                    <th scope="row" style={{ textAlign: "left", padding: "6px 10px 6px 0", fontSize: 14, width: 44 }}>{r.pos}</th>
                    <td style={{ padding: "6px 0", width: "100%" }}>
                      <div style={{ background: COLORS.softGray, borderRadius: 100, height: 12 }}>
                        <div style={{ width: `${(r.pct / max) * 100}%`, background: COLORS.blue, height: 12, borderRadius: 100 }} />
                      </div>
                    </td>
                    <td style={{ padding: "6px 0 6px 12px", fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>{r.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ flex: "1 1 320px" }}>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: COLORS.gray }}>{CTR_BENCHMARK.note}</p>
              <p style={{ margin: "10px 0 0", fontSize: 14 }}>
                <a href={CTR_BENCHMARK.source.href} rel="noopener" target="_blank" style={{ color: COLORS.blue, fontWeight: 600 }}>
                  {CTR_BENCHMARK.source.text}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Closing invitation: back to #check with the domain field focused; no lookup runs. */
export function FinalCta() {
  return (
    <section style={{ padding: "0 0 80px" }}>
      <div
        className="fs-cta-inner"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: 64,
          borderRadius: 24,
          textAlign: "center",
          backgroundImage: "url(https://framerusercontent.com/images/uBWoN7hnAElyBXYe18qKfbasI.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h2 style={{ color: "#fff", fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.1, margin: "0 0 24px" }}>
          Where does your website rank on Google?
        </h2>
        <FocusCheckLink />
      </div>
    </section>
  );
}
