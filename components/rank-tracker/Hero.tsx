import { Reveal } from "@/components/site/Reveal";
import { AppCtaLink } from "@/components/site/AppCtaLink";
import { COLORS } from "@/components/site/constants";
import { SerpForm } from "@/components/serp-checker/SerpForm";
import { HeroReportButton } from "@/components/site/HeroReportButton";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import { LANGS, LANG_NAMES, PATHS, type Lang, type RankTrackerCopy } from "./copy";

export function Hero({ c, lang }: { c: RankTrackerCopy; lang: Lang }) {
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
            {c.hero.h1}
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
            {c.hero.sub}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {/* The main action is to start tracking; the form is a secondary quick try. */}
          <AppCtaLink
            path={c.signupPath}
            className="fs-btn"
            style={{
              display: "inline-block",
              background: "#fff",
              color: COLORS.blue,
              boxShadow: "0 8px 24px rgba(0,0,0,.15)",
              padding: "16px 36px",
              borderRadius: 100,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 17,
            }}
          >
            {c.hero.cta}
          </AppCtaLink>
          <p style={{ color: "#fff", fontSize: 15, fontWeight: 600, margin: "36px 0 14px", opacity: 0.92 }}>
            {c.hero.tryLabel}
          </p>
          <SerpForm labels={c.form} submitLabel={c.submitLabel} />
          <div style={{ marginTop: 24 }}>
            <HeroReportButton href={SAMPLE_REPORTS.rank.href} label={c.hero.reportButton} />
          </div>
          {/* The other languages of this page (hreflang points Google at them too). */}
          <p style={{ marginTop: 20, color: "#fff", opacity: 0.85, fontSize: 14 }}>
            {c.hero.languages}{" "}
            {LANGS.filter((l) => l !== lang).map((l, i) => (
              <span key={l}>
                {i > 0 && " · "}
                <a href={PATHS[l]} hrefLang={l === "pt" ? "pt-BR" : l} lang={l} style={{ color: "#fff", fontWeight: 600 }}>
                  {LANG_NAMES[l]}
                </a>
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </header>
  );
}
