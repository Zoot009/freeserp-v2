import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import { GUEST_RESULTS } from "./data";

const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.65, color: COLORS.gray, margin: "16px 0 0" };
const h3: React.CSSProperties = { fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: COLORS.black, margin: "40px 0 0" };
const a: React.CSSProperties = { color: COLORS.blue, fontWeight: 600 };

export function WhatIsChecker() {
  return (
    <section
      id="what-is-checker"
      className="fs-serp-section"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px 0", scrollMarginTop: 80 }}
    >
      <SectionHead title="What is a SERP checker?" />
      <Reveal>
        <div style={{ maxWidth: 720, margin: "40px auto 0" }}>
          <p style={{ ...p, marginTop: 0 }}>
            A SERP is a search engine results page. A SERP checker shows which pages rank for a keyword in a chosen
            country and on a chosen device. Add your website to find its highest organic position and ranking URL.
          </p>
          <p style={p}>
            See what a check returns in the <a href="#sample" style={a}>sample report</a>, or{" "}
            <a href="#compare" style={a}>compare free SERP checkers</a>. Only need one site&apos;s position?{" "}
            <a href="/website-ranking-checker" style={a}>Check one website</a>.
          </p>

          <h3 id="how-to-read" style={{ ...h3, scrollMarginTop: 90 }}>How to read your SERP position</h3>
          <p style={p}>
            A position of 12 means eleven organic listings appear ahead of yours. A free check reads the top{" "}
            {GUEST_RESULTS} organic results for your keyword, country and device, and records when it ran. If your
            domain is there, the report shows its best position and every URL of yours that ranks, with the
            competitors above it. If it isn&apos;t, you&apos;ll see “No match” with the number of results checked: the
            page may still rank further down.
          </p>
          <p style={p}>
            Google can also show an AI Overview, a featured snippet, a local pack or People also ask. These features
            can change what users see before the first organic link, but they don&apos;t count as organic positions.
          </p>

          <h3 id="serp-features" style={{ ...h3, scrollMarginTop: 90 }}>SERP features in your results</h3>
          <p style={p}>
            When the results page includes AI Overviews, featured snippets, People also ask or local packs, the report
            lists them under “Detected features”. “None detected” means the page had none of them. “Unavailable” means
            the source didn&apos;t return feature data for that check, not that the features were absent.
          </p>
          <p style={p}>
            <a href="#checker" style={a}>Run a check</a> to see them for your keyword. What you entered stays in the
            form.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
