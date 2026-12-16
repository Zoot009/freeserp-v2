import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { SerpForm } from "@/components/serp-checker/SerpForm";
import { HeroReportButton } from "@/components/site/HeroReportButton";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import { LANGS, LANG_NAMES, PATHS, type Lang, type RankTrackerCopy } from "./copy";

const linkOnBlue: React.CSSProperties = { color: "#0b0d12", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 };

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
        scrollMarginTop: 60,
      }}
    >
      <div
        className="fs-serp-hero-inner"
        style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "80px 40px", position: "relative", zIndex: 1 }}
      >
        <Reveal>
          {/* Visible breadcrumb, matching the BreadcrumbList markup. */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 14, color: "#fff", opacity: 0.9 }}>
            <Link href="/" style={{ color: "#fff" }}>{c.hero.breadcrumbHome}</Link>
            <span aria-hidden> › </span>
            <span aria-current="page">{c.hero.breadcrumb}</span>
          </nav>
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
              maxWidth: 680,
              margin: "20px auto 36px",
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
          {/* The free check is the first action; saving comes after a result. */}
          <SerpForm labels={c.form} submitLabel={c.submitLabel} variant="tracker" trackerText={c.result} />

          {/* Facts strip directly below the form. */}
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
            {c.facts.map((f) => (
              <li key={f.value} style={{ background: "rgba(255,255,255,.94)", borderRadius: 12, padding: "12px 14px", textAlign: "left" }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#0454ff" }}>{f.value}</div>
                <div style={{ fontSize: 13, color: "#3d3d3d" }}>{f.label}</div>
              </li>
            ))}
          </ul>

          <p style={{ margin: "18px 0 0", color: "#0b0d12", fontSize: 14.5, display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#plans" style={linkOnBlue}>{c.hero.plansLink}</a>
            <a href="#compare" style={linkOnBlue}>{c.hero.compareLink}</a>
            <a href="/serp-checker" style={linkOnBlue}>{c.hero.serpLink}</a>
          </p>
          <div style={{ marginTop: 20 }}>
            <HeroReportButton href={SAMPLE_REPORTS.rank.href} label={c.hero.reportButton} variant="onLight" />
          </div>
          {/* The other languages of this page (hreflang points Google at them too). */}
          <p style={{ marginTop: 18, color: "#0b0d12", fontSize: 14.5 }}>
            {c.hero.languages}{" "}
            {LANGS.filter((l) => l !== lang).map((l, i) => (
              <span key={l}>
                {i > 0 && " · "}
                <a href={PATHS[l]} hrefLang={l} lang={l} style={linkOnBlue}>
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
