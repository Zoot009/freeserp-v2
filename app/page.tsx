import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const DESCRIPTION =
  "FreeSERP offers SEO tools for rank tracking, SERP analysis, keyword research and website audits. Get 100 free credits monthly for your first 3 months.";

const baseMetadata: Metadata = {
  title: "FreeSERP — Rank Tracking and Competitor Intelligence Tool",
  description: DESCRIPTION,
  alternates: { canonical: "https://freeserp.com" },
  authors: [{ name: "FreeSERP" }],
  creator: "FreeSERP",
  publisher: "FreeSERP",
  robots: { index: true, follow: true },
  openGraph: {
    title: "FreeSERP — Rank Tracking and Competitor Intelligence Tool",
    description: DESCRIPTION,
    url: "https://freeserp.com",
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeSERP — Rank Tracking and Competitor Intelligence Tool",
    description: DESCRIPTION,
  },
};

export async function generateMetadata() {
  return withSeoMeta("/", baseMetadata);
}
import { Hero } from "@/components/home/Hero";
import { Ticker } from "@/components/home/Ticker";
import { InsideApp } from "@/components/home/InsideApp";
import { Trackers } from "@/components/home/Trackers";
import { Toolkit } from "@/components/home/Toolkit";
import { Capabilities } from "@/components/home/Capabilities";
import { Credits } from "@/components/home/Credits";
import { Pricing } from "@/components/home/Pricing";
import { Benefits } from "@/components/home/Benefits";
import { Compare } from "@/components/serp-checker/Compare";
import { Integration } from "@/components/home/Integration";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { Cta } from "@/components/home/Cta";
import {
  HOME_SOFTWARE_APP_SCHEMA,
  HOME_FAQ_SCHEMA,
} from "@/components/home/data";
import { withSeoMeta } from "@/lib/seoMeta";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SOFTWARE_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }} />
      <Nav />
      <Hero />
      <Ticker />
      <InsideApp />
      <Trackers />
      <Toolkit />
      <Capabilities />
      <Credits />
      <Pricing />
      <Benefits />
      <Compare />
      <Integration />
      <Testimonials />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}
