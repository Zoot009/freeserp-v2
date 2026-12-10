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
import { RankCheckResultDemo } from "@/components/demos/RankCheckResultDemo";
import { withSeoMeta } from "@/lib/seoMeta";

const PAGE_URL = "https://freeserp.com/website-ranking-checker";
const DESCRIPTION =
  "Check your website rankings on Google with FreeSERP's free website ranking checker. Find keyword positions and monitor your search visibility.";

const baseMetadata: Metadata = {
  title: "Website Ranking Checker — Where Does My Site Rank? | FreeSERP",
  description: DESCRIPTION,
  keywords:
    "website ranking checker, check website ranking, website rank checker, check my website ranking on Google, website rank finder, Google ranking checker, improve website ranking, why did my ranking drop",
  alternates: { canonical: PAGE_URL },
  authors: [{ name: "FreeSERP" }],
  creator: "FreeSERP",
  publisher: "FreeSERP",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Website Ranking Checker — Where Does My Site Rank? | FreeSERP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Ranking Checker — Where Does My Site Rank? | FreeSERP",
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
      <DemoSection
        title="What Your Ranking Check Returns"
        sub="One check, one keyword: your position in the top 100, the page that ranks and every site above you."
        badge="EXAMPLE RESULT"
      >
        <RankCheckResultDemo />
      </DemoSection>
      <HowItWorks />
      <WhyChecker />
      <WhoUses />
      <TrackerCallout />
      <Faq />
      <Footer />
    </>
  );
}
