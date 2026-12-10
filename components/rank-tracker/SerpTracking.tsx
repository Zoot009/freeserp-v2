import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import type { RankTrackerCopy } from "./copy";

/** What a daily SERP tracker records, then Google vs Bing as its own subsection. */
export function SerpTracking({ s }: { s: NonNullable<RankTrackerCopy["serpTracking"]> }) {
  return (
    <section id="serp-tracking" style={{ maxWidth: 1080, margin: "0 auto", padding: "100px 20px 0", scrollMarginTop: 80 }}>
      <SectionHead title={s.title} sub={s.intro} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 14,
          marginTop: 40,
        }}
      >
        {s.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.05}>
            <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 22, height: "100%" }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>{it.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div style={{ maxWidth: 760, margin: "48px auto 0" }}>
          <h3 style={{ fontSize: "clamp(20px, 2.5vw, 26px)", fontWeight: 600, letterSpacing: "-0.03em", margin: "0 0 10px" }}>
            {s.bing.title}
          </h3>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: COLORS.gray, margin: 0 }}>{s.bing.text}</p>
        </div>
      </Reveal>
    </section>
  );
}
