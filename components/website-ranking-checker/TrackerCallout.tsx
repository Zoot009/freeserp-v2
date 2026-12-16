import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { COLORS } from "@/components/site/constants";
import { GUIDES } from "./data";

/** Stands where the paid tracking-report preview was: that report belongs to the rank tracker. */
export function TrackerCallout() {
  return (
    <section style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 20px 0" }}>
      <Reveal>
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 14,
            borderLeft: `3px solid ${COLORS.blue}`,
            background: COLORS.blueBg,
            fontSize: 17,
            lineHeight: 1.5,
            color: COLORS.black,
          }}
        >
          Need a history of your rankings?{" "}
          <Link href="/rank-tracker" style={{ color: COLORS.blue, fontWeight: 600 }}>
            Explore Rank Tracker →
          </Link>{" "}
          Scheduled monitoring is a paid feature.
        </div>
      </Reveal>
      <Reveal>
        <div id="guides" style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 12px" }}>Guides</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link href={g.href} style={{ display: "block", padding: "14px 16px", borderRadius: 12, border: `1px solid ${COLORS.border}`, color: COLORS.blue, fontWeight: 600 }}>
                  {g.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
