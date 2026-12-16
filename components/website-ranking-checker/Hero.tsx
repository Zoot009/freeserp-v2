import { Reveal } from "@/components/site/Reveal";
import { SerpForm } from "@/components/serp-checker/SerpForm";
import { SPEC_STRIP } from "./data";

export function Hero() {
  return (
    <header
      id="check"
      className="fs-serp-hero"
      style={{
        minHeight: "100vh",
        paddingTop: 60,
        display: "flex",
        alignItems: "center",
        textAlign: "center",
        backgroundImage:
          "url(https://framerusercontent.com/images/LTzUgqhBMU0fYD8l2vHeGvu8dQI.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        scrollMarginTop: 60,
      }}
    >
      <div
        className="fs-serp-hero-inner"
        style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "80px 40px", position: "relative", zIndex: 1 }}
      >
        <Reveal>
          <h1
            style={{
              color: "#fff",
              fontSize: "clamp(36px, 5.5vw, 76px)",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Free Website Ranking Checker
          </h1>
          <p
            style={{
              color: "#fff",
              maxWidth: 640,
              margin: "20px auto 40px",
              fontSize: 17,
              lineHeight: 1.5,
              fontWeight: 400,
              letterSpacing: "-0.2px",
              opacity: 0.92,
            }}
          >
            Find your Google position, the page that ranks and the sites above you. Choose a country and check mobile or desktop results. No sign-up required.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <SerpForm
            variant="website"
            submitLabel="Check my website ranking"
            labels={{
              keywordPlaceholder: "e.g. waterproof rain jacket",
              keywordHint: "One keyword per check. Results are for one country and one device.",
              keywordIsUrl: "That's a website. Put it under Your website, and here type what people search for, e.g. “waterproof rain jacket”.",
              keywordRequired: "Enter a keyword to check, e.g. “waterproof rain jacket”.",
            }}
          />
          {/* Specification strip directly below the form. */}
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "24px auto 0",
              maxWidth: 920,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 10,
            }}
          >
            {SPEC_STRIP.map((f) => (
              <li key={f.value} style={{ background: "rgba(255,255,255,.94)", borderRadius: 12, padding: "12px 14px", textAlign: "left" }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#0454ff" }}>{f.value}</div>
                <div style={{ fontSize: 13, color: "#3d3d3d" }}>{f.label}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </header>
  );
}
