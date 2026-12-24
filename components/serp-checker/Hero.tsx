import { Reveal } from "@/components/site/Reveal";
import { Garland, HeroSnow } from "@/components/site/Christmas";
import { SerpForm } from "./SerpForm";
import { COUNTRY_COUNT, GUEST_RESULTS } from "./data";

export function Hero() {
  return (
    <header
      className="fs-serp-hero"
      style={{
        paddingTop: 140,
        paddingBottom: 120,
        textAlign: "center",
        position: "relative",
      }}
    >
      <HeroSnow />
      <Garland />
      <div className="fs-serp-hero-inner" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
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
            Free SERP Checker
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
            See the top {GUEST_RESULTS} organic Google results for a keyword in any of {COUNTRY_COUNT} countries. Choose desktop
            or mobile, then add your website to highlight where it ranks.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <SerpForm
            variant="checker"
            submitLabel="Check Google SERP"
            labels={{
              keywordPlaceholder: "e.g. running shoes",
              keywordHint: "The search you want to see on Google.",
              keywordIsUrl: "That's a website. Type what people search for instead, e.g. “running shoes”.",
              keywordRequired: "Enter a keyword to check, e.g. “running shoes”.",
              sitTight: "🎅 Santa’s elves are reading Google’s results for “{keyword}”… this can take ~20–30 seconds.",
            }}
          />
        </Reveal>
      </div>
    </header>
  );
}
