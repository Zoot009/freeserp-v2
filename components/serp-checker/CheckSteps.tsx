import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import { CHECK_STEPS } from "./data";

/** /serp-checker's three public steps. HOWTO_SCHEMA is built from the same CHECK_STEPS. */
export function CheckSteps() {
  return (
    <section id="how-it-works" style={{ padding: "24px 0 100px", scrollMarginTop: 80 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead title="How to check your Google SERP ranking" titleColor={COLORS.black} />
        <ol className="fs-grid-3" style={{ listStyle: "none", padding: 0, margin: "40px 0 0" }}>
          {CHECK_STEPS.map((s, i) => (
            <li key={s.id} id={s.id} style={{ scrollMarginTop: 90 }}>
              <Reveal delay={i * 0.08} style={{ height: "100%" }}>
                <div className="fs-card" style={{ background: "#fff", borderRadius: 16, padding: 28, height: "100%", textAlign: "left" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", color: COLORS.blue }}>STEP {s.n}</span>
                  <h3 style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", margin: "8px 0 0" }}>{s.name}</h3>
                  <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: "10px 0 0" }}>{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
