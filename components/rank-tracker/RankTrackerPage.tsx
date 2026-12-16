import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Steps } from "@/components/serp-checker/Steps";
import { DemoSection } from "@/components/demos/DemoSection";
import { RankTrackerDemo } from "@/components/demos/RankTrackerDemo";
import { Hero } from "./Hero";
import { WhyTracker } from "./WhyTracker";
import { UseCases } from "./UseCases";
import { SerpTracking, Platforms, Plans, Compare, Guides } from "./SerpTracking";
import { Faq } from "./Faq";
import { Cta } from "./Cta";
import { HREFLANG, LANGS, LANG_NAMES, PATHS, RANK_TRACKER_COPY, STEP_SHOTS, pageUrl, rankTrackerSchemas, type Lang } from "./copy";

const OG_LOCALE: Record<Lang, string> = { en: "en_US", es: "es_ES", pt: "pt_BR" };

/**
 * /rank-tracker, /es/rank-tracker and /pt/rank-tracker. Each is canonical to
 * itself and lists the others as hreflang alternates, with English as
 * x-default, so Google shows a searcher the version in their language.
 */
export function rankTrackerMetadata(lang: Lang): Metadata {
  const c = RANK_TRACKER_COPY[lang];
  return {
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    alternates: {
      canonical: PATHS[lang],
      languages: {
        [HREFLANG.en]: PATHS.en,
        [HREFLANG.es]: PATHS.es,
        [HREFLANG.pt]: PATHS.pt,
        "x-default": PATHS.en,
      },
    },
    authors: [{ name: "FreeSERP" }],
    creator: "FreeSERP",
    publisher: "FreeSERP",
    robots: { index: true, follow: true },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: pageUrl(lang),
      siteName: "FreeSERP",
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: (Object.keys(OG_LOCALE) as Lang[]).filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
  };
}

export function RankTrackerPage({ lang }: { lang: Lang }) {
  const c = RANK_TRACKER_COPY[lang];
  // Same screenshots in every language, matched to the five steps; translated text.
  const steps = c.steps.items.map((it, i) => ({
    ...STEP_SHOTS[i]!,
    n: String(i + 1).padStart(2, "0"),
    route: "",
    label: it.label,
    title: it.title,
    text: it.text,
    alt: it.alt,
  }));

  return (
    <>
      {rankTrackerSchemas(lang).map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* The root layout is shared and says lang="en"; this page's language goes on
          <html> here (the body wrapper below also carries it in the server HTML).
          ponytail: client-side only; move /es and /pt under their own root layout if more pages get translated. */}
      {lang !== "en" && (
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(HREFLANG[lang])}` }} />
      )}
      {/* Site chrome (nav, footer) stays English; the page body is translated. */}
      <Nav currentNav="Free SERP Checker" />
      <div lang={HREFLANG[lang]}>
        <Hero c={c} lang={lang} />
        <DemoSection title={c.demo.title} sub={c.demo.sub}>
          <RankTrackerDemo tracker />
        </DemoSection>
        <Steps title={c.steps.title} sub={c.steps.sub} steps={steps} />
        <WhyTracker c={c} />
        <UseCases c={c} />
        <SerpTracking s={c.serpTracking} />
        <Platforms p={c.platforms} />
        <SampleReport {...SAMPLE_REPORTS.rank} copy={c.sampleReport} downloadOpensReport />
        <Plans p={c.plans} />
        <Compare c={c.compare} />
        <Guides g={c.guides} />
        <Faq c={c} />
        <Cta c={c} />
      </div>
      <Footer
        languages={{
          label: `${c.schema.breadcrumb}:`,
          links: LANGS.map((l) => ({ name: LANG_NAMES[l], href: PATHS[l], lang: HREFLANG[l] })),
        }}
      />
    </>
  );
}
