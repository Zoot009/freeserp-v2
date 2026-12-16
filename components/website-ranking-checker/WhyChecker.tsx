import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";
import { COLORS } from "@/components/site/constants";
import { RichText } from "@/components/site/RichText";
import { FEATURE_BLOCKS } from "./data";

/** Free access, country and device, competitors, drops, improvement and AI Overviews: one H2 each. */
export function WhyChecker() {
  return (
    <section id="guide" style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 40px 0", scrollMarginTop: 80 }}>
      {FEATURE_BLOCKS.map((block, i) => (
        <Reveal key={block.title} delay={i * 0.04}>
          <div
            id={block.id}
            style={{ display: "flex", gap: 24, alignItems: "flex-start", padding: "40px 0", borderTop: `1px solid ${COLORS.border}`, scrollMarginTop: 80 }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 48,
                height: 48,
                borderRadius: 12,
                background: COLORS.blueBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 4,
              }}
            >
              <Image src={block.img} alt={block.alt} title={block.title} width={28} height={28} style={{ display: "block" }} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 600, letterSpacing: "-0.03em", margin: "0 0 14px" }}>{block.title}</h2>
              {block.paras.map((para, j) => (
                <p key={j} style={{ fontSize: 16, lineHeight: 1.65, color: COLORS.gray, margin: j === 0 ? 0 : "12px 0 0" }}>
                  <RichText text={para} />
                </p>
              ))}
              {block.list && (
                <ul style={{ margin: "12px 0 0", paddingLeft: 20, color: COLORS.gray, fontSize: 16, lineHeight: 1.65 }}>
                  {block.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
