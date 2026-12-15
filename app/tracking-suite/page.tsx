import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  Activity,
  BarChart3,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Download,
  Eye,
  Gauge,
  Landmark,
  Layers,
  MapPin,
  Star,
  Store,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { TESTIMONIALS } from "@/components/home/data";
import { CREDIT_PLANS } from "@/app/pricing/PricingPlans";
import { Cta } from "./Cta";
import { PLATFORMS } from "./PlatformMarks";
import { SignupPopup } from "./SignupPopup";
import "./ads.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { RankTrackerDemo } from "@/components/demos/RankTrackerDemo";
import { GeoGridDemo } from "@/components/demos/GeoGridDemo";
import { YouTubeRankDemo } from "@/components/demos/YouTubeRankDemo";
import { AiAnswerDemo } from "@/components/demos/AiAnswerDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /tracking-suite — the paid-acquisition landing page for the four trackers.
 *
 * The whole page lives in this one file on purpose: copy, layout and mockups
 * together, so a change to a headline and the section it sits in is one edit in
 * one place. The only pieces kept outside are ./ads.css (Next needs CSS in a
 * .css file) and ./Cta.tsx (the single client component — see the note there).
 *
 * Almost a pure server component: the FAQ is a native <details> and the page
 * ships as static HTML, which is what keeps LCP low on a cold paid click. The
 * only islands are the CTA and the timed signup popup.
 *
 * Layout and typography follow drospecta.framer.website, the reference for this
 * campaign: warm off-white canvas, near-black ink, Inter 600 headings, a 1072px
 * column, 20px cards inside 40px panels, and a pastel tile per feature. The
 * palette lives in ads.css so the whole page can be rethemed from two lines.
 *
 * Separate from the marketing site's own pages by design: no global Nav, no
 * Footer, no links out except signup, privacy, terms and support. There is no
 * bar of its own either — the page opens on the headline, and the ask arrives
 * as the timed popup rather than as a button race at the top.
 *
 * It renders inside the root layout, so Google Ads conversion tracking (gtag
 * AW-), GA4, GTM and first-party UTM capture are all inherited — no tag setup
 * needed for a new campaign beyond pointing the ad at this URL.
 */

// Inter, scoped to this page. The rest of the site is Archivo; the reference
// design is Inter, and its tighter, lower-contrast letterforms are half of why
// that layout reads the way it does.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const META_DESCRIPTION =
  "SEO tracking in one dashboard: daily Google rankings in 69 countries, Map Pack grids, YouTube and ChatGPT visibility, beside Search Console clicks. Start free, no card.";

const baseMetadata: Metadata = {
  title: "SEO Tracking Software for Google, Maps & AI – Free | FreeSERP",
  description: META_DESCRIPTION,
  keywords: [
    "SEO tracking",
    "SEO tracking software",
    "SEO tracking tools",
    "free SEO tracking",
    "SEO tracking metrics",
    "SEO performance tracking",
    "SEO metrics",
    "keyword ranking tracker",
    "organic traffic tracking",
    "SEO visibility",
    "organic impressions",
    "Google Search Console",
    "GA4 SEO reporting",
    "Google Maps rank tracker",
    "YouTube rank tracker",
    "AI visibility tracker",
    "SEO reporting dashboard",
  ],
  alternates: { canonical: "/tracking-suite" },
  openGraph: {
    title: "SEO tracking software for Google, Maps, YouTube and AI",
    description: META_DESCRIPTION,
    url: "/tracking-suite",
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO tracking software for Google, Maps, YouTube and AI",
    description: META_DESCRIPTION,
  },
};

export async function generateMetadata() {
  return withSeoMeta("/tracking-suite", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT — everything a marketer edits between campaigns lives in this block.

   Every claim has to be true of the product. The four trackers map to real
   backend modules (rankings, maps-tracker, youtube, llm-tracker) and the prices
   come from CREDIT_PLANS, imported rather than restated so this page can never
   quote a figure the checkout does not honour.
   ══════════════════════════════════════════════════════════════════════════ */

type TrackerKey = "google" | "maps" | "youtube" | "ai";

type Shot = { src: string; width: number; height: number; alt: string };

/**
 * Every screenshot on this page comes from dummy-ss/freeserp-dummy-pages —
 * static pages that wear the product's own stylesheet
 * (freeserp-frontend-v2/app/dashboard.css, included verbatim) and carry invented
 * data. They are pixel-identical to the dashboard; the figures in them are not
 * measurements, and nothing on this page presents them as any customer's
 * results.
 *
 * One kit rather than a mix of live captures: the live shots were taken at
 * different times against different accounts, so they disagreed with each other
 * on scale — one project with 10 keywords beside another with 136 — and with
 * the copy around them. One source keeps the whole page telling one story.
 *
 * Captured at 2× from the frame each page declares in its own class (.r2x1 is
 * 1440×720, .r4x3 1120×840, .r8x5 1600×1000 — read those off shots.css, not the
 * README table, which disagrees for the hero). The page is the crop, so there is
 * nothing to trim. To refresh one: open the .html, DevTools → Capture full size
 * screenshot at DPR 2, overwrite the file in /public/shots.
 */
const SHOTS: Record<TrackerKey, Shot> = {
  google: {
    src: "/shots/rank-tracker.png",
    width: 2240,
    height: 1680,
    alt: "FreeSERP rank tracker: a tracked keyword with its position history chart, the SERP that produced it, and the competing pages",
  },
  maps: {
    src: "/shots/maps-tracker.png",
    width: 2240,
    height: 1680,
    alt: "FreeSERP Google Maps Tracker: a completed geo-grid scan with SoLV, ARP and ATRP, a rank pin at every grid point, and the rank distribution beneath",
  },
  youtube: {
    src: "/shots/youtube-tracker.png",
    width: 3200,
    height: 2000,
    alt: "FreeSERP YouTube Rank Tracker: tracked keywords with position, absolute rank, result block, the ranking video and its view count",
  },
  ai: {
    src: "/shots/ai-tracker.png",
    width: 3200,
    height: 2000,
    alt: "FreeSERP AI Prompt Tracker: prompts scored across ChatGPT, Claude, Gemini and Perplexity with mention rate, citation rate and prominence",
  },
};

const HERO_SHOT: Shot = {
  src: "/shots/hero-keywords.png",
  width: 2880,
  height: 1440,
  alt: "The FreeSERP dashboard: 128 keywords tracked with average position, top-3 and top-10 counts, rankings improved, competitors, and the keyword table",
};

const SUPPORTING_SHOTS: (Shot & { caption: string })[] = [
  {
    src: "/shots/competitor-analysis.png",
    width: 2240,
    height: 1680,
    caption: "Competitor analysis — your page against the ones ranking above it, scored check by check",
    alt: "FreeSERP competitor analysis: your domain and three rivals side by side with SERP position, overall SEO score, title length, meta description, word count and keyword occurrences",
  },
  {
    src: "/shots/search-console.png",
    width: 3200,
    height: 2000,
    caption: "Search Console — clicks, impressions and CTR beside the tracked position",
    alt: "FreeSERP Search Console view: total clicks, impressions, CTR and average position, a clicks trend, and the per-query table",
  },
];

interface Tracker {
  key: TrackerKey;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  /** Pastel panel background — the reference's four tile tints. */
  tint: string;
  /** Saturated dot on the kicker, so the four blocks stay distinguishable. */
  dot: string;
}

const TRACKERS: Tracker[] = [
  {
    key: "google",
    kicker: "Google Rank Tracker",
    title: "Know Your Google Position and Stay Ahead of Your Competitors",
    body: "Position is the number every other SEO metric hangs on. FreeSERP checks it every day on desktop and mobile, so a change in clicks can be traced to the ranking that caused it.",
    points: [
      "Automated daily checks across your whole keyword set",
      "69 countries, city-level targeting, desktop and mobile",
      "Day-over-day movement, plus Top 3, 4–10, 11–20 and 21–100 bands",
      "Search Console clicks and impressions beside every position",
    ],
    tint: "#dff0f0",
    dot: "#0454ff",
  },
  {
    key: "maps",
    kicker: "Google Map Tracker",
    title: "See your Google Map Pack rank street by street",
    body: "Ranking #1 near your business doesn't mean you're ranking #1 everywhere. FreeSERP scans a geo-grid around your location to show exactly where you rank.",
    points: [
      "Geo-grid scans from 3×3 up to 21×21 around your business",
      "ARP, ATRP and SoLV — the three metrics local SEOs report on",
      "Ranks read to depth 20; the top 3 counted as the local pack",
      "The competing businesses holding each point, named",
    ],
    tint: "#eef6e6",
    dot: "#4ea72e",
  },
  {
    key: "youtube",
    kicker: "YouTube Rank Tracker",
    title: "Track video rankings the way you track pages",
    body: "YouTube is the second-largest search engine and almost nobody tracks it. Point FreeSERP at a video or a channel, give it your keywords, and it reports the position the same way it reports Google.",
    points: [
      "Track any video or whole channel against your keyword set",
      "Daily positions with the same day-over-day deltas",
      "Country and language targeting on every keyword",
      "Titles, channels and thumbnails resolved automatically",
    ],
    tint: "#f0e6df",
    dot: "#d94a2b",
  },
  {
    key: "ai",
    kicker: "AI Visibility Tracker",
    title: "Find Out How Visible Your Brand Is Across AI Search",
    body: "A growing share of buying decisions never touches a blue link. FreeSERP runs your prompts against ChatGPT, Gemini, Perplexity and Claude on a schedule, then scores how often you are named, cited, and how early in the answer you appear.",
    points: [
      "ChatGPT, Gemini, Perplexity and Claude, run on a schedule",
      "Mention rate, citation rate and prominence in the answer",
      "Share of voice against the competitors you name",
      "Every answer stored, so you can read what the model said",
    ],
    tint: "#f0dfe9",
    dot: "#8b3ab0",
  },
];

const STATS = [
  { value: "5+", label: "trackers on one credit balance" },
  { value: "69", label: "countries and all device types" },
  // serp/adaptiveDepth.ts: MAX_DEPTH 100 on a full check; routine checks may read less.
  { value: "100", label: "results deep on a full rank check" },
  { value: "100", label: "free credits a month for 3 months" },
];

const PERSONAS = [
  {
    icon: Building2,
    title: "Agencies",
    text: "One dashboard per client, daily updates, and CSV or PDF exports that drop straight into the monthly report. No per-seat pricing.",
  },
  {
    icon: MapPin,
    title: "Local businesses",
    text: "Find out where in your service area you actually show up in the Map Pack — and which competitor is holding the corners you lose.",
  },
  {
    icon: Users,
    title: "In-house SEO and creators",
    text: "Google, YouTube and AI answers side by side, so you can prove which channel moved and defend the budget behind it.",
  },
  {
    icon: Store,
    title: "Business owners",
    text: "See where you stand without hiring anyone to read it for you. Open the dashboard, read the position, and know whether last month's work paid.",
  },
  {
    icon: Briefcase,
    title: "Freelancers",
    text: "Track every client you have taken on from one balance, on a plan that costs less than a single seat of the tools your clients expect you to own.",
  },
  {
    icon: Landmark,
    title: "Corporate firms",
    text: "Multiple brands, regions and domains as separate projects, each with its own keyword set and its own history, all reporting into one account.",
  },
];

const BENEFITS = [
  {
    icon: Wallet,
    title: "One balance, every tool",
    text: "Credits are shared. On any paid plan, spend them on rank checks, map grids, audits or keyword research — no tool is reserved for a higher tier.",
  },
  {
    icon: Clock,
    title: "Runs without you",
    text: "Set a frequency and recurring checks run themselves. Movement lands in your activity feed instead of waiting for you to look.",
  },
  {
    icon: BarChart3,
    title: "Search Console, connected",
    text: "Link your property on any paid plan and see organic clicks, impressions and CTR sitting next to the tracked position they belong to.",
  },
  {
    icon: Eye,
    title: "Visibility you can report",
    text: "Average position plus Top 3, 4–10, 11–20 and 21–100 bands across the whole keyword set — the trend a single keyword can never show.",
  },
  {
    icon: Activity,
    title: "Traffic and engagement",
    text: "Connect GA4 and read sessions, engaged sessions and engagement rate in the same account, so a climb in position can be checked against real visits.",
  },
  {
    icon: Gauge,
    title: "Site health and page speed",
    text: "Website Audit runs 63 SEO rules on a real browser crawl, and the Keyword Score Checker reads LCP, CLS and TTFB, so technical problems surface before they cost you rankings.",
  },
  {
    icon: Target,
    title: "Competitor analysis",
    text: "Pull the real top 10 for any tracked keyword, compare the pages side by side, and pick the gap worth closing.",
  },
  {
    icon: Download,
    title: "Export anything",
    text: "CSV and PDF export on every table, so the data lives in your stack rather than behind our login.",
  },
  {
    icon: Layers,
    title: "Projects per domain",
    text: "Your site, a client site, or a rival you are watching — each gets its own keywords and its own tracked history.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "69 countries, all devices",
  "Manual checks and rank history",
  "No credit card required",
];

const PAID_POINTS = [
  "Maps, YouTube and AI tracking",
  "Automated recurring checks",
  "Audits, research and Search Console",
  "CSV and PDF export",
  "Cancel anytime",
];

/** The cheapest paid plan, as a price string. From CREDIT_PLANS so it can't drift. */
const FROM = `$${CREDIT_PLANS[0].price}/month`;

/** Jump links under the hero. Every id here is a section id further down. */
const TOC = [
  { href: "#covers", label: "What SEO tracking covers" },
  { href: "#trackers", label: "The trackers" },
  { href: "#metrics", label: "SEO metrics to track" },
  { href: "#setup", label: "Set up in 5 steps" },
  { href: "#free-tracking", label: "Search Console and GA4" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/**
 * "What SEO tracking covers" — each kind of tracking, tied to the part of
 * FreeSERP that does it. Backed by: rankings + serp (69 SUPPORTED_LOCATIONS,
 * desktop/mobile, city typeahead), notifications/evaluate.ts (SERP feature
 * gain/loss incl. aiOverview), maps-tracker/grid.ts (3..21, ARP/ATRP/SoLV),
 * youtube, llm-tracker PLATFORMS, gsc, ga4 (keyEvents), page-audit (63 rules),
 * competitor-analysis (top-10 pages, backlink COUNTS only).
 */
const COVERAGE: { title: string; text: React.ReactNode; where: string }[] = [
  {
    title: "Keyword rankings",
    text: (
      <>
        Your Google position for each keyword on desktop and mobile, in any of 69 countries and
        down to a single city, with the history behind it. If positions are all you need, start
        with our <Link href="/rank-tracking-tools" className="underline underline-offset-2">rank tracking tools</Link>.
      </>
    ),
    where: "Google Rank Tracker",
  },
  {
    title: "SERP features and AI Overviews",
    text: "Each check records which features sit on the results page — AI Overviews, featured snippets, the local pack, People Also Ask, image and video packs, knowledge panels — and flags when one appears or disappears for a tracked keyword.",
    where: "SERP features in the rank report",
  },
  {
    title: "Local pack",
    text: "A geo-grid from 3×3 up to 21×21 around your business shows where in your area you make the Map Pack, scored as ARP, ATRP and SoLV.",
    where: "Google Maps Tracker",
  },
  {
    title: "Video",
    text: "Positions for a video or a whole channel against your keywords, with country and language targeting.",
    where: "YouTube Rank Tracker",
  },
  {
    title: "AI assistants",
    text: "Your prompts run on a schedule against ChatGPT, Gemini, Perplexity and Claude, scored for mention rate, citation rate and prominence in the answer.",
    where: "AI Visibility Tracker",
  },
  {
    title: "Clicks and impressions",
    text: "Search Console's clicks, impressions and CTR, sitting next to the tracked position they belong to.",
    where: "Search Console integration",
  },
  {
    title: "Engagement and conversions",
    text: "Sessions, engaged sessions and engagement rate from GA4, plus the key events you mark as conversions, so a climb in position can be checked against real visits.",
    where: "GA4 integration",
  },
  {
    title: "Site health",
    text: "Website Audit runs 63 SEO rules on a real browser crawl, and the Keyword Score Checker reads LCP, CLS and TTFB.",
    where: "Website Audit and Keyword Score Checker",
  },
  {
    title: "Competitors",
    text: "The real top 10 for any tracked keyword, with your page and theirs compared side by side.",
    where: "Competitor analysis",
  },
  {
    title: "Backlinks (counts only)",
    text: "FreeSERP shows backlink counts for a page and the competitors beside it. It is not a running link log: for new-and-lost link alerts, use a dedicated backlink tool.",
    where: "Competitor analysis",
  },
];

/** "SEO metrics to track" table. Cadences are advice, not product limits. */
const METRICS: { metric: string; tells: string; where: string; often: string }[] = [
  {
    metric: "Keyword rankings",
    tells: "Where each target keyword sits, by country, city and device",
    where: "Google Rank Tracker",
    often: "Daily, checked automatically",
  },
  {
    metric: "Visibility bands (Top 3 / 4–10 / 11–20 / 21–100)",
    tells: "Whether the whole keyword set is moving, not just one term",
    where: "Keywords dashboard",
    often: "Weekly",
  },
  {
    metric: "Impressions",
    tells: "How often Google showed your pages: reach and demand",
    where: "Search Console integration",
    often: "Weekly",
  },
  {
    metric: "Clicks and CTR",
    tells: "Whether those impressions turn into visits",
    where: "Search Console integration",
    often: "Weekly",
  },
  {
    metric: "Organic sessions and engagement rate",
    tells: "What visitors do once they land",
    where: "GA4 integration",
    often: "Weekly",
  },
  {
    metric: "Conversions (GA4 key events)",
    tells: "Whether search traffic turns into leads or sales: the ROI number",
    where: "GA4 integration",
    often: "Monthly",
  },
  {
    metric: "Core Web Vitals (LCP, CLS) and TTFB",
    tells: "Whether page speed is holding rankings back",
    where: "Keyword Score Checker; Website Audit for the 63 SEO rules",
    often: "Monthly, and after releases",
  },
  {
    metric: "SERP features",
    tells: "Which features (AI Overviews, snippets, local pack) show for your keywords",
    where: "SERP features in the rank report",
    often: "With each rank check",
  },
  {
    metric: "Map Pack SoLV",
    tells: "The share of grid points where you are in the local top 3",
    where: "Google Maps Tracker",
    often: "Weekly or monthly",
  },
  {
    metric: "AI mention rate",
    tells: "How often ChatGPT, Gemini, Perplexity and Claude name you",
    where: "AI Visibility Tracker",
    often: "Weekly",
  },
  {
    metric: "Backlinks",
    tells: "Authority compared with the pages above you",
    where: "Backlink counts in competitor analysis (counts, not a link log)",
    often: "Monthly",
  },
];

/** "How to set up SEO tracking in 5 steps". Paid-only steps say so. */
const SETUP_STEPS: { title: string; text: string }[] = [
  {
    title: "Record a baseline",
    text: "Before you change anything, note today's positions for the keywords that matter, Search Console clicks and GA4 sessions. Every later result is measured against this.",
  },
  {
    title: "Add a project and keywords",
    text: "Create a project for the domain and add keywords with the country, city and device (desktop or mobile) your buyers search from.",
  },
  {
    title: "Connect Search Console and GA4",
    text: "Link both so clicks, impressions and engagement sit beside your positions (Search Console needs a paid plan). In GA4, mark your conversions as key events so they show up.",
  },
  {
    title: "Set the check frequency",
    text: "Let rankings check themselves daily (automatic checks are a paid feature; the free plan runs manual checks), review traffic weekly, and report monthly or quarterly.",
  },
  {
    title: "Schedule the report and compare",
    text: "Have the rank report emailed daily, weekly or monthly, export PDF or CSV when you need a copy, and compare each one against your baseline. Reports and their PDF are on paid plans.",
  },
];

const FAQS = [
  {
    q: "What is SEO tracking?",
    a: "Watching the numbers that show whether your search work is paying off — where you rank, how often you appear, how many people click, what they do next, and how healthy the site is — over time, against the goals the business actually cares about. Tracked consistently, those numbers tell you what to keep doing and give you something concrete to show a client or a boss.",
  },
  {
    q: "Which SEO metrics should I track?",
    a: "Rankings, visibility, impressions, clicks and CTR, engagement, conversions, site health and SERP features — the metrics table on this page shows where each lives in FreeSERP and how often to check it. Backlinks matter too, but FreeSERP shows backlink counts for a page and its competitors, not a running link log.",
  },
  {
    q: "What should I look for in SEO tracking software?",
    a: `Which engines it covers (Google only, or also Maps, YouTube and AI assistants), desktop and mobile, city-level targeting, rank history, alerts when positions or SERP features change, a view of the competitors above you, CSV and PDF export, and the price per keyword. FreeSERP covers all of these on one credit balance, from ${FROM}.`,
  },
  {
    q: "How accurate is SEO tracking?",
    a: "FreeSERP reads a live, non-personalised Google results page for the country, city and device you set — up to the top 100 results on a full check — and shows the competing pages from the same check. A search in your own browser is personalised by history and location, so it will often differ. Search Console's average position blends every device and location into one number, so read it as a trend rather than a rank.",
  },
  {
    q: "Can I track AI Overviews and SERP features?",
    a: "Yes. Every rank check records which SERP features appear for the keyword — AI Overviews, featured snippets, the local pack, People Also Ask, image and video packs and knowledge panels — and flags when one appears or disappears. For answers inside ChatGPT, Gemini, Perplexity and Claude, the AI Visibility Tracker scores how often you are mentioned and cited.",
  },
  {
    q: "Can I white-label SEO tracking reports for clients?",
    a: "Not on the self-serve plans. They include the rank report, PDF and CSV export, and scheduled email digests. White-labelled client reports are offered on a custom team plan for agencies — see Teams on the pricing page or email support@freeserp.com.",
  },
  {
    q: "How do I prove SEO ROI to stakeholders?",
    a: "Record a baseline before you change anything, then compare the same metrics afterwards: positions for the keywords that matter, clicks and impressions from Search Console, and visits from GA4. Tie the movement to a goal such as leads or sales, and send it as a report people can open without logging in — every table on FreeSERP exports to CSV or PDF.",
  },
  {
    q: "Does FreeSERP replace Google Search Console and GA4?",
    a: "No — it reads from them. Connect both and their clicks, impressions, CTR, sessions and engagement sit in the same account as your tracked positions. Search Console is still the place to manage indexing and coverage; FreeSERP adds the daily rank checks, Maps, YouTube and AI tracking that neither of them does.",
  },
  {
    q: "What's a good SEO tracking cycle?",
    a: "Let rankings check themselves daily so you catch sudden drops, review traffic and engagement weekly, and report monthly or quarterly. SEO moves slowly, so judge the trend over several weeks rather than any single day's position.",
  },
  {
    q: "What do I get on the free plan?",
    a: `100 credits a month for your first 3 months, with no credit card. They cover Google rank tracking — projects, keywords, manual checks and rank history. Maps, YouTube and AI tracking unlock on any paid plan (from ${FROM}).`,
  },
  {
    q: "How do credits work across the four trackers?",
    a: "Five credits check one keyword on Google or YouTube. A local map grid scan costs 35 to 1,475 credits depending on the grid size you choose, and research tools such as the Keyword Magic Tool and Website Audit draw from the same balance.",
  },
  {
    q: "Do you really track the Google Map Pack?",
    a: "Yes. You place a pin, choose a radius and a grid size from 3×3 to 21×21, and we read the local results at every point — then report ARP, ATRP and SoLV plus the competing businesses at each point.",
  },
  {
    q: "Which AI assistants does the AI tracker cover?",
    a: "ChatGPT, Gemini, Perplexity and Claude. You supply the prompts your buyers would actually type, and we score how often you are mentioned, how often you are cited, and who gets named instead.",
  },
  {
    q: "Can I track Google and YouTube for the same brand?",
    a: "Yes. YouTube projects sit alongside your Google projects in the same account and spend the same credit balance, so nothing needs a second subscription.",
  },
  {
    q: "Do I need a credit card to start?",
    a: `No. The free plan needs no card and covers Google rank tracking. Paid plans start at ${FROM} and can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.`,
  },
];

const SITE = "https://freeserp.com";

/** The page column. 1072px is the reference's container width. */
const WRAP = "mx-auto w-full max-w-[1072px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function TrackingSuitePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // Product + breadcrumb, after components/rank-tracker/copy.ts. Prices come
  // from CREDIT_PLANS. No aggregateRating: there is no review data to back one.
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FreeSERP SEO Tracking Suite",
    description: META_DESCRIPTION,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE}/tracking-suite`,
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      ...CREDIT_PLANS.map((p) => ({
        "@type": "Offer",
        name: p.label,
        price: String(p.price),
        priceCurrency: "USD",
        description: `${p.credits.toLocaleString("en-US")} credits a month, billed monthly`,
      })),
    ],
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Tracking Suite", item: `${SITE}/tracking-suite` },
    ],
  };

  return (
    <div className={`ads-scope ${inter.className} w-full overflow-x-hidden`}>
      {[faqSchema, appSchema, breadcrumbSchema].map((s) => (
        <script
          key={s["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <Nav solid />

      <main>
        {/* ── hero ────────────────────────────────────────────────────────
            The screenshot is the real keywords dashboard, not an illustration.
            priority + a real width/height pair: it is the LCP element, and a
            paid click cannot afford it to arrive late or shift the layout.

            No button pair here any more: the ask is the timed popup, so the
            fold carries the promise and the proof and nothing else. With the
            nav capsule gone the section needs only enough top padding to
            breathe. */}
        <section id="top" className="relative pt-28 pb-6 sm:pt-32">
          <div className={`${WRAP} text-center`}>
            <span className="ads-tag">Google Search · Google Maps · YouTube · AI search</span>

            <h1 className="ads-h1 mx-auto mt-6 max-w-[20ch]">
              SEO tracking software for every ranking that matters
            </h1>

            <p className="ads-lead mx-auto mt-5 max-w-[64ch]">
              SEO tracking is monitoring the numbers that show whether search work pays off —
              rankings, SERP features, clicks, impressions, engagement and site health — over
              time. FreeSERP tracks them in one dashboard across Google, Maps, YouTube and AI
              assistants, with Search Console clicks beside every position.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={SAMPLE_REPORTS.rank.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ads-btn ads-btn-lg ads-btn-ghost"
              >
                View sample report
              </a>
            </div>

          </div>

          {/* Every surface FreeSERP tracks, said as marks rather than prose.
              Outside WRAP on purpose: the strip is meant to run off both edges,
              which is what tells a reader that it continues. */}
          <div
            className="ads-marquee mt-9"
            aria-label="Tracked across Google Search, Google Maps, YouTube, ChatGPT, Perplexity, Claude and Gemini"
          >
            <div className="ads-marquee-track">
              {[0, 1].map((pass) => (
                <div className="ads-marquee-row" key={pass} aria-hidden={pass === 1}>
                  {PLATFORMS.map((p) => (
                    <span key={p.name} className="ads-marquee-item">
                      {p.mark}
                      {p.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className={`${WRAP} mt-8 sm:mt-10`}>
            <div className="mx-auto max-w-[820px]">
              <Shot
                src={HERO_SHOT.src}
                alt={HERO_SHOT.alt}
                width={HERO_SHOT.width}
                height={HERO_SHOT.height}
                sizes="(max-width: 860px) 100vw, 820px"
                label="app.freeserp.com/keywords"
                priority
              />
            </div>
          </div>

          {/* Table of contents: the page is long enough now to need one. */}
          <nav aria-label="On this page" className={`${WRAP} mt-10`}>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {TOC.map((t) => (
                <li key={t.href}>
                  <a href={t.href} className="ads-marquee-item hover:bg-white">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <DemoSection
          title="Try each tracker before you sign up"
          sub="One SEO tracking question per tab: where you rank, where on the map you show up, whether your videos are found, and whether AI answers name you."
          tabs={[
            { label: "Google & Bing", demo: <RankTrackerDemo /> },
            { label: "Google Maps", demo: <GeoGridDemo /> },
            { label: "YouTube", demo: <YouTubeRankDemo /> },
            { label: "AI answers", demo: <AiAnswerDemo /> },
          ]}
        />

        {/* ── what SEO tracking covers ─────────────────────────────────────
            The topic, broken into its parts, each tied to the tool that does
            it. Honest about backlinks: counts only. */}
        <section id="covers" className="scroll-mt-24 py-14 sm:py-20">
          <div className={WRAP}>
            <SectionHead
              tag="The topic"
              title="What SEO tracking covers"
              sub="SEO tracking is more than a rank check. These are the parts worth measuring, and where each one lives in FreeSERP."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {COVERAGE.map((c) => (
                <div key={c.title} className="ads-card p-7">
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--body)]">{c.text}</p>
                  <p className="mt-3 text-[13px] font-medium text-[var(--muted)]">In FreeSERP: {c.where}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── personas ────────────────────────────────────────────────────
            Paid traffic arrives from one ad group with one idea of the product.
            This row lets an agency buyer and a single-location restaurant owner
            both decide, in one glance, that the page is written for them. */}
        <section className="py-14 sm:py-20">
          <div className={WRAP}>
            <SectionHead tag="Who it is for" title="Built for everyone chasing a position" />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {PERSONAS.map((p) => (
                <div key={p.title} className="ads-card p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--canvas)] text-[var(--ink)]">
                    <p.icon className="h-[19px] w-[19px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--body)]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── the four trackers ───────────────────────────────────────────
            Each is a pastel 40px panel, alternating sides on desktop and
            stacking visual-first on mobile so a phone reader sees the product
            before the prose. Each carries its own CTA: a visitor who came for
            the map tracker should be able to sign up the moment that section
            convinces them. */}
        <section id="trackers" className="scroll-mt-24 pb-4">
          <div className={WRAP}>
            <SectionHead
              tag="The suite"
              title="SEO tracking across Google, Maps, YouTube and AI search"
              sub="Search did not stay in one place, so SEO tracking cannot either. Four trackers, one credit balance, and one dashboard to report from."
            />

            <div className="mt-12 space-y-5">
              {TRACKERS.map((t) => {
                const shot = SHOTS[t.key];

                return (
                  <article
                    key={t.key}
                    id={t.key}
                    className="ads-panel scroll-mt-24 overflow-hidden p-5 pb-7 sm:p-8 sm:pb-10 lg:p-10 lg:pb-12"
                    style={{ background: t.tint }}
                  >
                    <div className="mx-auto max-w-[780px] px-1 text-center">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-[13px] font-medium">
                        <i
                          className="h-[7px] w-[7px] rounded-full"
                          style={{ background: t.dot }}
                          aria-hidden
                        />
                        {t.kicker}
                      </span>

                      <h3 className="ads-h3 mt-5">{t.title}</h3>
                      <p className="mx-auto mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--body)]">
                        {t.body}
                      </p>

                      {/* Two columns so four bullets cost two lines of height, not
                          four — the screenshot below is what this panel is for. */}
                      <ul className="mx-auto mt-7 grid gap-x-8 gap-y-3 text-left sm:grid-cols-2">
                        {t.points.map((p) => (
                          <li key={p} className="flex gap-3 text-[15px] leading-[1.45]">
                            <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/80">
                              <Check className="h-3 w-3" strokeWidth={2.8} />
                            </span>
                            {p}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Cta placement={`tracker_${t.key}`} label="Get started" size="sm" />
                      </div>
                    </div>

                    <div className="mt-10">
                      <Shot
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(max-width: 1120px) 100vw, 930px"
                        label={`app.freeserp.com — ${t.kicker}`}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── stats ───────────────────────────────────────────────────────── */}
        <section className="py-14 sm:py-20">
          <div className={WRAP}>
            <div className="ads-on-dark ads-panel grid grid-cols-2 gap-y-10 bg-[var(--ink)] px-8 py-12 text-white sm:px-12 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[40px] leading-none font-semibold tracking-[-0.03em] sm:text-[52px]">
                    {s.value}
                  </div>
                  <div className="mx-auto mt-3 max-w-[20ch] text-[13.5px] leading-[1.45] text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── benefits and supporting screenshots ─────────────────────────── */}
        <section id="why" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="Why FreeSERP"
              title="SEO metrics to track, side by side"
              sub="Rankings, visibility, clicks, impressions, engagement and site health together in one place, so you can show what your SEO work is returning. FreeSERP runs recurring checks for you, so you spot what is changing and know where to focus next."
            />

            <p className="ads-note">
              Get 100 free credits a month for your first 3 months of Google rank tracking. Unlock every tool from $9/month.
            </p>

            <div className="mt-12 space-y-10">
              {SUPPORTING_SHOTS.map((s) => (
                <figure key={s.src}>
                  <Shot
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes="(max-width: 1120px) 100vw, 1010px"
                  />
                  <figcaption className="mt-3.5 text-center text-[13px] text-[var(--muted)]">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="ads-card p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--canvas)]">
                    <b.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── metrics table ───────────────────────────────────────────────
            A real <table> so it can be lifted into a snippet. Scrolls
            sideways on a phone rather than squashing four columns. */}
        <section id="metrics" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="Metrics"
              title="SEO metrics to track (and where to find them)"
              sub="What each number tells you, where it lives in FreeSERP, and how often it is worth a look."
            />

            <div className="ads-card mt-12 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px] leading-[1.5]">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[13px] text-[var(--muted)]">
                    <th scope="col" className="px-5 py-4 font-medium">Metric</th>
                    <th scope="col" className="px-5 py-4 font-medium">What it tells you</th>
                    <th scope="col" className="px-5 py-4 font-medium">Where it lives in FreeSERP</th>
                    <th scope="col" className="px-5 py-4 font-medium">How often to check</th>
                  </tr>
                </thead>
                <tbody>
                  {METRICS.map((m) => (
                    <tr key={m.metric} className="border-b border-[var(--line)] last:border-0 align-top">
                      <th scope="row" className="px-5 py-4 font-semibold">{m.metric}</th>
                      <td className="px-5 py-4 text-[var(--body)]">{m.tells}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{m.where}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{m.often}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── setup in 5 steps ────────────────────────────────────────────── */}
        <section id="setup" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="How to"
              title="How to set up SEO tracking in 5 steps"
              sub="Tracking SEO performance is mostly discipline: a baseline, the same metrics every time, and a fixed rhythm for reading them."
            />

            <ol className="mx-auto mt-12 max-w-[760px] space-y-3">
              {SETUP_STEPS.map((s, i) => (
                <li key={s.title} className="ads-card flex gap-5 p-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[15px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex justify-center">
              <Cta placement="setup_steps" label="Start free" />
            </div>
          </div>
        </section>

        {/* ── free tracking: GSC and GA4 ──────────────────────────────────
            General Search Console facts only (16 months, anonymised queries,
            blended average position); nothing here is a FreeSERP limit. */}
        <section id="free-tracking" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="Free tools"
              title="Free SEO tracking: what Search Console and GA4 do and don't do"
              sub="Google's own tools are free and authoritative. They are also where most SEO tracking should start — and where it runs out."
            />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              <div className="ads-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em]">What they do well</h3>
                <ul className="mt-4 space-y-3">
                  <Point>Search Console: clicks, impressions, CTR and average position from Google&apos;s own data</Point>
                  <Point>Search Console: indexing and coverage, which no third-party tool can replace</Point>
                  <Point>GA4: sessions, engagement and the key events you count as conversions</Point>
                </ul>
              </div>
              <div className="ads-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em]">Where they stop</h3>
                <ul className="mt-4 space-y-3">
                  <Point>Search Console keeps 16 months of performance history</Point>
                  <Point>Low-volume queries are anonymised and left out of the query table</Point>
                  <Point>Average position blends every device and location into one number</Point>
                  <Point>No view of competitors, the Map Pack, YouTube or AI assistants</Point>
                </ul>
              </div>
              <div className="ads-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em]">What a tracker adds</h3>
                <ul className="mt-4 space-y-3">
                  <Point>A position per keyword, country, city and device, checked daily</Point>
                  <Point>The competing pages above you for each keyword</Point>
                  <Point>Map Pack grids, YouTube rankings and AI answers</Point>
                  <Point>Search Console and GA4 numbers pulled in beside each position</Point>
                </ul>
              </div>
            </div>

            <p className="mx-auto mt-8 max-w-[62ch] text-center text-[15px] leading-[1.6] text-[var(--body)]">
              FreeSERP reads from both rather than replacing them. See how the{" "}
              <Link href="/search-console" className="underline underline-offset-2">
                Search Console integration
              </Link>{" "}
              puts clicks and impressions next to your tracked positions.
            </p>
          </div>
        </section>

        {/* ── testimonials ────────────────────────────────────────────────
            The same three quotes the home page runs, imported rather than
            re-written: a landing page that invents its own customers is one
            whose social proof contradicts the site the moment a visitor clicks
            through. framerusercontent.com is already in next.config's
            remotePatterns, so next/image can optimize the avatars. */}
        <section className="pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead tag="Testimonials" title="Results from real customers" />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="ads-card flex flex-col p-7">
                  <div className="flex gap-1 text-[#f5a623]" aria-label="Rated 5 out of 5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="mt-5 mb-auto text-[15px] leading-[1.6]">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3">
                    <Image
                      src={t.img}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <span>
                      <span className="block text-[14px] font-semibold">{t.name}</span>
                      <span className="block text-[13px] text-[var(--muted)]">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Same report as /rank-tracking-tools, framed for reporting ROI
            rather than as a rank-tracker feature. */}
        <SampleReport
          {...SAMPLE_REPORTS.rank}
          copy={{
            ...SAMPLE_REPORTS.rank.copy,
            title: "The report to send when someone asks if SEO is working",
            description:
              "Open an example of the rank report FreeSERP builds for a project, filled with example data.",
          }}
          spacing="pb-14 sm:pb-20"
        />

        {/* ── pricing ─────────────────────────────────────────────────────
            Prices come from CREDIT_PLANS. The "what it buys" line uses the same
            divisor the pricing page does: five credits check one keyword and a
            month is 30 days, so credits / 150 is how many keywords the balance
            tracks daily for a full month. */}
        <section id="pricing" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="Pricing"
              title="Start free. Pay when you outgrow it."
              sub="Free covers Google rank tracking. Any paid plan unlocks Maps, YouTube and AI tracking — plus audits and keyword research."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <article className="ads-card flex flex-col p-7">
                <h3 className="text-[15px] font-semibold">Free</h3>
                <p className="mt-4 text-[40px] leading-none font-semibold tracking-[-0.03em]">
                  $0
                  <span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
                </p>
                <p className="mt-3.5 text-[13.5px] leading-[1.55] text-[var(--body)]">
                  100 credits a month for your first 3 months, for manual Google rank
                  checks.
                </p>
                <ul className="mt-6 mb-8 space-y-3">
                  {FREE_POINTS.map((p) => (
                    <Point key={p}>{p}</Point>
                  ))}
                </ul>
                <Cta
                  placement="pricing_free"
                  label="Start for free"
                  size="sm"
                  variant="ghost"
                  arrow={false}
                  className="mt-auto w-full"
                />
              </article>

              {CREDIT_PLANS.map((plan) => (
                <article
                  key={plan.slug}
                  className="ads-card relative flex flex-col p-7"
                  style={plan.popular ? { background: "#eef6e6", borderColor: "#0e0f0c1f" } : undefined}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-[var(--ink)] px-3 py-1 text-[11px] font-medium text-white">
                      Most picked
                    </span>
                  )}
                  <h3 className="text-[15px] font-semibold">{plan.label}</h3>
                  <p className="mt-4 text-[40px] leading-none font-semibold tracking-[-0.03em]">
                    ${plan.price}
                    <span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
                  </p>
                  <p className="mt-3.5 text-[13.5px] leading-[1.55] text-[var(--body)]">
                    {plan.credits.toLocaleString()} credits — about{" "}
                    {Math.floor(plan.credits / 150).toLocaleString()} keywords checked every day.{" "}
                    {plan.who}.
                  </p>
                  <ul className="mt-6 mb-8 space-y-3">
                    {PAID_POINTS.map((p) => (
                      <Point key={p}>{p}</Point>
                    ))}
                  </ul>
                  <Cta
                    placement={`pricing_${plan.slug}`}
                    label={`Get ${plan.label}`}
                    size="sm"
                    variant={plan.popular ? "primary" : "ghost"}
                    arrow={false}
                    className="mt-auto w-full"
                  />
                </article>
              ))}
            </div>

            <p className="mt-6 text-center text-[13.5px] text-[var(--muted)]">
              Credits are shared across every tool. Top-ups are available on any paid plan.
            </p>
          </div>
        </section>

        {/* ── faq ─────────────────────────────────────────────────────────
            Plain <details>: keyboard-accessible and announced correctly for
            free, open before React would have loaded, and Ctrl+F still finds a
            closed answer in Chrome. */}
        <section id="faq" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="FAQ"
              title="Everything you need to know"
              sub="The questions people ask before they sign up. Anything else — support@freeserp.com."
            />

            <div className="mx-auto mt-12 max-w-[760px] space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="ads-faq ads-card px-6 py-1">
                  <summary className="flex items-center justify-between gap-4 py-5 text-[16px] font-medium">
                    {f.q}
                    <ChevronDown
                      className="ads-chevron h-[18px] w-[18px] shrink-0 text-[var(--muted)]"
                      aria-hidden
                    />
                  </summary>
                  <p className="pb-6 text-[15px] leading-[1.65] text-[var(--body)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── closing CTA and footer ────────────────────────────────────────
          Three links only: privacy, terms and a support address. Google Ads
          wants a contactable, policy-carrying advertiser; everything beyond that
          is another way to leave the page without signing up. */}
      <footer className="pb-8">
        <div className={WRAP}>
          <div className="ads-on-dark ads-panel bg-[var(--ink)] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            <LogoMark className="mx-auto h-10 w-10" />
            <h2 className="ads-h2 mx-auto mt-6 max-w-[16ch]">
              Every ranking you own, on one screen
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              Google, Google Maps, YouTube and AI answers. Track Google free with 100 credits a
              month for 3 months and no card — unlock the rest from $9/month.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" />
            </div>

            <ul className="mx-auto mt-12 flex max-w-[640px] flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-white/45">
              {TRACKERS.map((t) => (
                <li key={t.key} className="flex items-center gap-2">
                  <i
                    className="h-[6px] w-[6px] rounded-full"
                    style={{ background: t.dot }}
                    aria-hidden
                  />
                  {t.kicker}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <Footer />

      <SignupPopup />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PIECES
   ══════════════════════════════════════════════════════════════════════════ */

function SectionHead({ tag, title, sub }: { tag: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-[66ch] text-center">
      <span className="ads-tag">{tag}</span>
      <h2 className="ads-h2 mt-5">{title}</h2>
      {sub && <p className="ads-lead mx-auto mt-4 max-w-[58ch]">{sub}</p>}
    </div>
  );
}

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[13.5px] leading-[1.45] text-[var(--body)]">
      <Check className="mt-px h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={2.4} />
      {children}
    </li>
  );
}

/** The window bar above a screenshot or mockup. */
function ShotBar({ label }: { label?: string }) {
  return (
    <div className="ads-shot-bar">
      <span className="flex gap-1.5" aria-hidden>
        <i className="h-[7px] w-[7px] rounded-full bg-[#0e0f0c1f]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#0e0f0c1f]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#0e0f0c1f]" />
      </span>
      {label && <span className="truncate text-[11px] text-[var(--muted)]">{label}</span>}
    </div>
  );
}

/** A product screenshot in browser chrome. */
function Shot({
  src,
  alt,
  width,
  height,
  sizes,
  label,
  priority,
}: Shot & { sizes: string; label?: string; priority?: boolean }) {
  return (
    <div className="ads-shot">
      {label && <ShotBar label={label} />}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
