import { Reveal } from "@/components/site/Reveal";
import { Tag } from "@/components/site/Tag";
import { RichText } from "@/components/site/RichText";
import { COLORS } from "@/components/site/constants";
import { FAQ_ITEMS } from "./data";

export function Faq() {
  return (
    <section
      id="faq"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px 80px", scrollMarginTop: 80 }}
    >
      <div className="fs-row fs-faq-layout" style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
        <div className="fs-faq-sidebar" style={{ flex: "0 0 33%", minWidth: 0 }}>
          <Reveal>
            <Tag text="Common Questions" />
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 600,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                margin: "20px 0 16px",
              }}
            >
              Frequently asked questions
            </h2>
            <p style={{ color: COLORS.gray, fontSize: 16, lineHeight: 1.5 }}>
              How to check your website ranking, why it changes, and how to improve it. Still stuck? Email{" "}
              <a href="mailto:support@freeserp.com" style={{ color: COLORS.blue }}>support@freeserp.com</a>.
            </p>
          </Reveal>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          {FAQ_ITEMS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <details
                open={i === 0}
                style={{
                  padding: "16px 0 24px",
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <summary style={{ cursor: "pointer" }}>
                  <h3 style={{ display: "inline", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px", margin: 0 }}>
                    {f.q}
                  </h3>
                </summary>
                <p
                  style={{
                    margin: "12px 0 0",
                    color: COLORS.gray,
                    fontSize: 16,
                    lineHeight: 1.55,
                    maxWidth: 720,
                  }}
                >
                  <RichText text={f.a} />
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
