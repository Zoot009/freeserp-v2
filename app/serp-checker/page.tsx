import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/serp-checker/Hero";
import { CheckSteps } from "@/components/serp-checker/CheckSteps";
import { CheckerComparison, CheckerVsTracker } from "@/components/serp-checker/CheckerTables";
import { WhatIsChecker } from "@/components/serp-checker/WhatIsChecker";
import { WhyChecker } from "@/components/serp-checker/WhyChecker";
import { UseCases } from "@/components/serp-checker/UseCases";
import { Faq } from "@/components/serp-checker/Faq";
import { Cta } from "@/components/serp-checker/Cta";
import {
  BREADCRUMB_SCHEMA,
  SOFTWARE_APP_SCHEMA,
  HOWTO_SCHEMA,
  FAQ_SCHEMA,
} from "@/components/serp-checker/data";
import { withSeoMeta } from "@/lib/seoMeta";

const PAGE_URL = "https://freeserp.com/serp-checker";
// Interim title and meta (redline page 9): the top-100 / 5-keyword versions wait on those product changes.
const TITLE = "Free SERP Checker – Check Google Rankings | FreeSERP";
const DESCRIPTION =
  "Check a keyword’s Google ranking for your website. Choose a country and mobile or desktop results. Try the free SERP checker without signing up.";

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "SERP checker, keyword rank tracker, SEO tool, search engine position, free SERP tool",
  alternates: { canonical: PAGE_URL },
  authors: [{ name: "FreeSERP" }],
  creator: "FreeSERP",
  publisher: "FreeSERP",
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export async function generateMetadata() {
  return withSeoMeta("/serp-checker", baseMetadata);
}

export default function SerpCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <Nav currentNav="Free SERP Checker" />
      <div style={{
        position: "relative",
        overflow: "hidden",
        backgroundImage: "url(https://framerusercontent.com/images/LTzUgqhBMU0fYD8l2vHeGvu8dQI.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "top center",
      }}>
        <Hero />
        <CheckSteps />
      </div>
      <WhatIsChecker />
      <WhyChecker />
      <UseCases />
      <CheckerComparison />
      <CheckerVsTracker />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}
