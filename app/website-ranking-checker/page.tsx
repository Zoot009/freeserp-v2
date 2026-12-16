import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { HowItWorks } from "@/components/website-ranking-checker/HowItWorks";
import { TrackerCallout } from "@/components/website-ranking-checker/TrackerCallout";
import { Hero } from "@/components/website-ranking-checker/Hero";
import { WhyChecker } from "@/components/website-ranking-checker/WhyChecker";
import { WhoUses } from "@/components/website-ranking-checker/WhoUses";
import { Faq } from "@/components/website-ranking-checker/Faq";
import {
  BREADCRUMB_SCHEMA,
  SOFTWARE_APP_SCHEMA,
  HOWTO_SCHEMA,
  FAQ_SCHEMA,
} from "@/components/website-ranking-checker/data";
import { DemoSection } from "@/components/demos/DemoSection";
import { ExampleRankResult } from "@/components/website-ranking-checker/RankResult";
import { Specs, Troubleshoot, RankMeanings, FinalCta } from "@/components/website-ranking-checker/Sections";
import { withSeoMeta } from "@/lib/seoMeta";

const PAGE_URL = "https://freeserp.com/website-ranking-checker";
// The redlined snippet says "Google Top 100"; a free check reads the top 10, so that number stays out until guest depth changes.
const TITLE = "Free Website Ranking Checker – Google Position | FreeSERP";
const DESCRIPTION =
  "Check your live Google ranking in one of 69 countries on desktop or mobile. See your position, ranking URL and the sites above you. No sign-up.";

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "website ranking checker, check website ranking, website rank checker, check my website ranking on Google, website rank finder, Google ranking checker, improve website ranking, why did my ranking drop",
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
  return withSeoMeta("/website-ranking-checker", baseMetadata);
}

export default function WebsiteRankingCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <Nav currentNav="Free SERP Checker" />
      <Hero />
      <div id="example" style={{ scrollMarginTop: 60 }}>
        <DemoSection
          title="What’s in your website ranking result?"
          sub="See your position, the URL Google ranked and the pages ahead of you."
          badge="EXAMPLE RESULT"
        >
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <ExampleRankResult />
          </div>
        </DemoSection>
      </div>
      <Specs />
      <HowItWorks />
      <Troubleshoot />
      <RankMeanings />
      <WhyChecker />
      <WhoUses />
      <TrackerCallout />
      <Faq />
      <FinalCta />
      <Footer />
    </>
  );
}
