import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import { CHECKER_COMPARISON, COMPARISON_REVIEW_DATE, DECISION_ROWS } from "./data";

const th: React.CSSProperties = { textAlign: "left", padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#fff", background: "#13213f" };
const td: React.CSSProperties = { padding: "14px 16px", fontSize: 14.5, lineHeight: 1.5, color: COLORS.gray, verticalAlign: "top", borderTop: `1px solid ${COLORS.border}` };
const wrap: React.CSSProperties = { overflowX: "auto", marginTop: 40, border: `1px solid ${COLORS.border}`, borderRadius: 16 };
const section: React.CSSProperties = { maxWidth: 1280, margin: "0 auto", padding: "100px 40px 0", scrollMarginTop: 80 };

/** "Free SERP checkers compared": what each free tool shows, linked to its own page. */
export function CheckerComparison() {
  return (
    <section id="compare" className="fs-serp-section" style={section}>
      <SectionHead
        title="Free SERP checkers compared"
        sub="Need a quick position check, a full results list or a closer look at competitors? Start with what each free tool shows."
      />
      <Reveal>
        <div style={wrap}>
          <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Tool</th>
                <th scope="col" style={th}>Public result or input</th>
                <th scope="col" style={th}>Useful for</th>
                <th scope="col" style={th}>Limit or qualification</th>
              </tr>
            </thead>
            <tbody>
              {CHECKER_COMPARISON.map((r) => (
                <tr key={r.tool}>
                  <th scope="row" style={{ ...td, fontWeight: 600, color: COLORS.black }}>
                    <a href={r.href} rel={r.href.startsWith("https://freeserp.com") ? undefined : "noopener"} style={{ color: COLORS.blue }}>
                      {r.tool}
                    </a>
                  </th>
                  <td style={td}>{r.result}</td>
                  <td style={td}>{r.useful}</td>
                  <td style={td}>{r.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13, color: COLORS.subtle }}>
          From each tool&apos;s official page. Reviewed {COMPARISON_REVIEW_DATE}.
        </p>
      </Reveal>
    </section>
  );
}

/** "SERP checker vs rank tracker": which tool answers which question. */
export function CheckerVsTracker() {
  return (
    <section id="checker-vs-tracker" className="fs-serp-section" style={section}>
      <SectionHead title="SERP checker vs rank tracker" />
      <Reveal>
        <div style={wrap}>
          <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Choose</th>
                <th scope="col" style={th}>What you want</th>
                <th scope="col" style={th}>Next action</th>
              </tr>
            </thead>
            <tbody>
              {DECISION_ROWS.map((r) => (
                <tr key={r.choose}>
                  <th scope="row" style={{ ...td, fontWeight: 600, color: COLORS.black }}>{r.choose}</th>
                  <td style={td}>{r.want}</td>
                  <td style={td}>
                    <a href={r.href} style={{ color: COLORS.blue, fontWeight: 600 }}>{r.action} →</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
