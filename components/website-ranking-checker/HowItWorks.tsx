import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import { CHECK_STEPS } from "./data";

/** A one-off check in three steps; daily tracking is the rank tracker's job. */
export function HowItWorks() {
  return (
    <section id="how" style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 20px 0", scrollMarginTop: 80 }}>
      <SectionHead tag="How It Works" title="How to check your website ranking on Google" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
          marginTop: 40,
        }}
      >
        {CHECK_STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <div id={s.id} style={{ scrollMarginTop: 90, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, height: "100%" }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 100,
                  background: COLORS.blueBg,
                  color: COLORS.blue,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em", margin: "14px 0 6px" }}>{s.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.55, margin: 0 }}>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p style={{ textAlign: "center", fontSize: 16, margin: "28px 0 0", color: COLORS.black }}>
          Want to save your results?{" "}
          <Link href="/rank-tracker" style={{ color: COLORS.blue, fontWeight: 600 }}>
            Explore Rank Tracker →
          </Link>{" "}
          Automatic daily checks require a paid plan.
        </p>
      </Reveal>
    </section>
  );
}
