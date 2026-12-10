import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { COLORS } from "@/components/site/constants";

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
          Need a daily report with gainers, losers and SERP features?{" "}
          <Link href="/rank-tracker" style={{ color: COLORS.blue, fontWeight: 600 }}>
            See the free rank tracker →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
