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
  Store,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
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

const TITLE = "SEO Tracking Software – Free Google Rank Checks | FreeSERP";
const META_DESCRIPTION =
  "Track Google rankings in 69 countries. Connect Search Console and GA4 on paid plans. Try manual Google checks free for three months. No card required.";

const baseMetadata: Metadata = {
  title: TITLE,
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
    title: TITLE,
    description: META_DESCRIPTION,
    url: "/tracking-suite",
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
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
  alt: "Example FreeSERP keywords dashboard from a demo workspace with invented data: keywords tracked with average position, top-3 and top-10 counts, and the keyword table",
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
    body: "Position is the number every other SEO metric hangs on. FreeSERP checks it on desktop and mobile, so you can compare a change in clicks with the ranking beside it.",
    points: [
      "Automated daily checks on paid plans; manual checks on the free trial",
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
    body: "Point FreeSERP at a video or a channel, give it your keywords, and it reports the YouTube position the same way it reports Google — a separate search surface, tracked on its own.",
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
    body: "FreeSERP runs your prompts against ChatGPT, Gemini, Perplexity and Claude on a schedule, then scores how often you are named, how often you are linked, and how early in the answer you appear. This is separate from AI Overviews on Google's results page.",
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
  { value: "4", label: "tracking views on one credit balance" },
  { value: "69", label: "countries and all device types" },
  // serp/adaptiveDepth.ts: MAX_DEPTH 100 on a full check; routine checks may read less.
  { value: "100", label: "results deep on a full rank check" },
  { value: "100", label: "free credits a month for 3 months, Google only" },
];

const PERSONAS = [
  {
    icon: Building2,
    title: "Agencies",
    text: "Report monthly: a project per client, scheduled checks, and CSV or PDF rank exports for the client report.",
  },
  {
    icon: MapPin,
    title: "Local businesses",
    text: "Compare map grids: where in your service area you show up in the Map Pack, and which competitor holds the points you lose.",
  },
  {
    icon: Users,
    title: "In-house SEO and creators",
    text: "Monitor videos, search and AI answers side by side, and see which channel moved.",
  },
  {
    icon: Store,
    title: "Business owners",
    text: "Check leads: compare positions and clicks with the visits and enquiries they bring in.",
  },
  {
    icon: Briefcase,
    title: "Freelancers",
    text: "Manage client projects from one credit balance. Individual plans have one login.",
  },
  {
    icon: Landmark,
    title: "Corporate firms",
    text: "Compare regions: brands, markets and domains as separate projects, each with its own keyword set and history.",
  },
];

const BENEFITS = [
  {
    icon: Wallet,
    title: "One balance across tools",
    text: "Credits are shared. On paid plans, rank checks, map grids, audits and keyword research all spend the same balance.",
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
    title: "CSV and PDF exports",
    text: "Export rank reports as CSV or PDF on paid plans, so the data lives in your stack rather than behind our login.",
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


/** Jump links under the hero. Every id here is a section id further down. */
const TOC = [
  { href: "#coverage", label: "Coverage" },
  { href: "#metrics", label: "Metrics" },
  { href: "#setup", label: "Setup" },
  { href: "#compare", label: "Compare tools" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQs" },
];

/**
 * "What SEO tracking covers" — each kind of tracking, tied to the part of
 * FreeSERP that does it. Backed by: rankings + serp (69 SUPPORTED_LOCATIONS,
 * desktop/mobile, city typeahead), notifications/evaluate.ts (SERP feature
 * gain/loss incl. aiOverview), maps-tracker/grid.ts (3..21, ARP/ATRP/SoLV),
 * youtube, llm-tracker PLATFORMS, gsc, ga4 (keyEvents), page-audit (63 rules),
 * competitor-analysis (top-10 pages, backlink COUNTS only).
 */
const COVERAGE: { title: string; text: React.ReactNode; link: { href: string; label: string } }[] = [
  {
    title: "Keyword positions",
    text: (
      <>
        Compare country, city and device for each keyword on Google, with the history behind it.
        Bing is a separate engine inside the same rank view. If positions are all you need, start
        with our <Link href="/rank-tracking-tools" className="underline underline-offset-2">rank tracking tools</Link>.
      </>
    ),
    link: { href: "/rank-tracker", label: "Check Google rankings" },
  },
  {
    title: "SERP features",
    text: "Check AI Overviews, featured snippets, local packs and related questions on Google's results page. Each check records which features appear and flags when one appears or disappears. A feature on the page doesn't mean your brand was cited in it.",
    link: { href: "/rank-tracker", label: "See SERP features in the rank report" },
  },
  {
    title: "Local SEO tracking",
    text: "See where your business reaches the top three on a Maps grid — from 3×3 to 21×21 points, at the radius you set around your pin.",
    link: { href: "/google-maps-rank-tracker", label: "Explore a Maps grid" },
  },
  {
    title: "Video search",
    text: "Track a YouTube video or channel by country and language.",
    link: { href: "/youtube-rank-tracker", label: "Track YouTube" },
  },
  {
    title: "AI SEO tracking",
    text: "See which assistants — ChatGPT, Gemini, Perplexity and Claude — name your brand or cite your pages. This is separate from AI Overviews on Google's results page.",
    link: { href: "/ai-rank-tracker", label: "Track AI answers" },
  },
  {
    title: "Clicks and impressions",
    text: "Use Search Console to find pages with high impressions and few clicks, with clicks and impressions next to the tracked position.",
    link: { href: "/search-console", label: "Review clicks" },
  },
  {
    title: "Visits and leads",
    text: "Check organic sessions, engagement and key events in GA4, grouped by landing page and period. A conversion can't be assigned to one search query.",
    link: { href: "#setup", label: "See how to connect your data" },
  },
  {
    title: "Site health",
    text: "Review crawl findings and page speed after a release: Website Audit runs 63 SEO rules on a real browser crawl, and the Keyword Score Checker reads LCP, CLS and TTFB.",
    link: { href: "/site-audit", label: "Run a site audit" },
  },
  {
    title: "Competitor SEO tracking",
    text: "Compare your page with competing results for a keyword, check by check.",
    link: { href: "/competitor-analysis", label: "Compare competing pages" },
  },
  {
    title: "Backlink counts",
    text: "Compare authority signals in a competitor report at a point in time. It is not a running link log: for new and lost links, use a dedicated backlink tool.",
    link: { href: "/competitor-analysis", label: "Compare backlink counts" },
  },
];

/** "SEO tracking metrics" table: source and review rhythm, then the next action. Cadences are advice, not product limits. */
const METRICS: { metric: string; source: string; next: string }[] = [
  { metric: "Position and bands", source: "Rank tracker · daily / weekly", next: "Compare the same keyword set, device and market. Bands: top 3, 4–10, 11–20, 21–100 and unranked." },
  { metric: "SERP features", source: "Rank report · each check", next: "Look for a new AI Overview, local pack or featured result." },
  { metric: "Impressions, clicks, CTR", source: "Search Console · weekly", next: "Check high-impression pages with declining click rates. CTR = clicks ÷ impressions." },
  { metric: "Sessions and engagement", source: "GA4 · weekly", next: "Compare organic landing pages and review device changes." },
  { metric: "Key events", source: "GA4 · monthly", next: "Verify lead events and compare business value with costs." },
  { metric: "Map Pack share", source: "Maps · weekly", next: "Keep the same grid and radius. Share = top-three points ÷ measured grid points. Inspect weak locations." },
  { metric: "Video position", source: "YouTube · weekly", next: "Review the same video, query, country and language." },
  { metric: "Mentions and citations", source: "AI tracker · weekly", next: "Read the answers and compare named and linked sources. Rates use valid answers; failed samples are left out." },
  { metric: "Health and speed", source: "Site audit · monthly and after releases", next: "Investigate new issues. Recheck the page after each fix. LCP and CLS as measured, TTFB shown separately." },
  { metric: "Rival pages and backlinks", source: "Competitor report · monthly", next: "Review who gained position and compare backlink counts." },
];

/** "How to track SEO progress in 5 steps". Paid-only steps say so. */
const SETUP_STEPS: { title: string; text: string }[] = [
  {
    title: "Set a baseline",
    text: "Pick a goal. Save 28 days of search clicks, visits and leads where available. Record the starting positions.",
  },
  {
    title: "Create a project",
    text: "Add your domain and keywords. Choose the search location and device, then run the first check.",
  },
  {
    title: "Connect your data",
    text: "On a paid plan, connect the matching Search Console and GA4 properties. Confirm which events count as leads.",
  },
  {
    title: "Set a review schedule",
    text: "Use manual Google checks on the trial or schedule paid checks. Review traffic weekly and key events monthly.",
  },
  {
    title: "Share the results",
    text: "Compare like periods. Record changes and agree on one next action. Schedule a paid report or use your own summary.",
  },
];

/** "Compare SEO tracking tools by use case" — public prices checked on COMPARE_DATE. */
const COMPARE_DATE = "December 16, 2026";
const STARTER = CREDIT_PLANS[0];
const TOOL_ROWS: { name: string; href: string; fit: string; get: string; price: string }[] = [
  {
    name: "Google Search Console and GA4",
    href: "https://search.google.com/search-console/about",
    fit: "Measuring search demand, site traffic and lead events on your own website.",
    get: "Queries, clicks, impressions, organic sessions and configured key events. Use Search Console to check indexing.",
    price: "Free standard tools. Pair with a rank tracker for repeatable city and device checks or competitor monitoring.",
  },
  {
    name: "FreeSERP Starter",
    href: "/pricing",
    fit: "Teams using Google, Maps grids, YouTube and four AI assistants on one balance.",
    get: `${STARTER.credits} credits per month. Compare ranks with connected data. Choose how often to spend credits on each channel.`,
    price: `$${STARTER.price}/mo billed monthly, or $${STARTER.annual * 12}/year billed annually. ${STARTER.credits / 5} single-keyword Google checks if used only for that.`,
  },
  {
    name: "Semrush SEO",
    href: "https://www.semrush.com/pricing/seo/",
    fit: "Broader keyword research and competitor analysis alongside daily position tracking.",
    get: "The entry SEO plan lists 500 tracked keywords. Compare the add-ons needed for local and AI use cases.",
    price: "Listed at $139.95 monthly or $117.33/mo billed annually. Different limits make a direct cost-per-keyword claim misleading.",
  },
  {
    name: "Ahrefs Lite",
    href: "https://ahrefs.com/pricing",
    fit: "Teams combining backlink and site research with scheduled rank checks.",
    get: "The plan comparison lists 750 tracked keywords with weekly updates. Check costs for other update intervals.",
    price: "Listed at $129/mo. Compare the actual tracking cadence, markets and allowance before choosing a plan.",
  },
  {
    name: "AgencyAnalytics",
    href: "https://agencyanalytics.com/pricing",
    fit: "Agencies prioritizing client dashboards and branded reporting.",
    get: "Look at white-label workflows, data integrations and report delivery. Compare with FreeSERP's custom team plan.",
    price: "Check current pricing for a matching client count.",
  },
];

const FAQS = [
  {
    q: "What is SEO tracking?",
    a: "SEO tracking follows changes in search visibility, site visits and business outcomes over time. It helps you see which landing pages attract relevant traffic and where you might improve them.",
  },
  {
    q: "How do you track SEO?",
    a: "Choose a goal and record your starting results. Track the same queries, locations and devices, then review clicks in Search Console and organic sessions and leads in GA4. Compare equal periods after a change.",
  },
  {
    q: "Which SEO metrics should I track?",
    a: "Start with positions, impressions, clicks, click-through rate, organic sessions and the key events that matter to your business. Add site health, local visibility or AI citations when they support your goal.",
  },
  {
    q: "What software should I use for SEO?",
    a: "Search Console and GA4 are useful starting points for your own site. Add a tracker for scheduled keyword checks, local Maps results, YouTube or AI answers. Compare the cost at your actual check frequency.",
  },
  {
    q: "What should I look for in SEO tracking software?",
    a: "Check location and device options, ranking history, SERP features, alert rules, competitor views and data exports. For client work, check report branding, user access and limits on scheduled delivery.",
  },
  {
    q: "How accurate is SEO tracking?",
    a: "Each check captures one result set for a time, location and device. A personal search may differ. Search Console averages your top result across impressions in the selected segment. Compare matching settings and trends.",
  },
  {
    q: "What is a good SEO tracking cycle?",
    a: "Check priority positions daily if the budget allows, review clicks and engagement weekly, and report outcomes monthly or quarterly. Recheck site health after major releases and allow time for trends to emerge.",
  },
  {
    q: "How do I measure SEO ROI?",
    a: "Compare attributable gross profit with SEO costs. Subtract the cost from the profit, divide by the cost and multiply by 100. If you have only leads, report them separately or label any estimated lead value and assumptions.",
  },
  {
    q: "Can ChatGPT do my SEO?",
    a: "It can help organize keywords, interpret a report you share and draft ideas for a page. Check suggestions against actual search results, analytics and a site crawl before publishing changes.",
  },
  {
    q: "Is SEO still useful in 2026?",
    a: "Yes. Search results, Maps, videos and AI answers can all help people find a business. Check which channels send qualified visits, leads or sales. A better rank alone does not establish business value.",
  },
  {
    q: "Does FreeSERP replace Search Console and GA4?",
    a: "They work together. Google’s dashboards provide clicks, site engagement and key events. FreeSERP adds repeatable position checks and competitor views. Use Search Console directly for indexing and coverage.",
  },
  {
    q: "Can I get alerts when my rankings change?",
    a: "On paid plans, Rank Tracker can email you about sharp keyword movements, a move onto or off page one, or a SERP feature appearing or disappearing. The in-app activity feed shows changes from recurring checks. Check the project’s alert settings.",
  },
  {
    q: "Can I track AI Overviews and other SERP features?",
    a: "The rank report records features such as AI Overviews, featured snippets, local results and People Also Ask. A feature appearing on the results page does not establish that your brand was cited.",
  },
  {
    q: "How does local SEO tracking work?",
    a: "Choose a business, radius and grid size from 3×3 to 21×21. View rank at each point. Share of local voice shows the percentage of grid points where your business appears in the top three.",
  },
  {
    q: "Which AI assistants does FreeSERP track?",
    a: "Compare responses from ChatGPT, Gemini, Perplexity and Claude. Mention rate shows how often a brand appears. Citation rate shows how often a source links to it. Review the saved answers for context.",
  },
  {
    q: "Can I track Google and YouTube together?",
    a: "Paid plans let you track Google keywords and YouTube videos or channels using one credit balance. Review each channel separately because its rankings come from a different search surface.",
  },
  {
    q: "What does the free trial include?",
    a: "You get 100 credits each month for your first three months of manual Google rank checks and history. One keyword check uses five credits. Scheduled checks, Maps, YouTube and AI tracking require a paid plan.",
  },
  {
    q: "How do credits work across the trackers?",
    a: "A Google or YouTube keyword check costs 5 credits. Maps scans use 35–1,475 depending on grid size. AI answers use 5–35 each. Review the cost before scheduling.",
  },
  {
    q: "Can I white-label reports for clients?",
    a: "White-label reports are available on a custom team plan. Standard paid plans include rank reports, PDF and CSV exports and scheduled email summaries. Contact the team about branding and shared access.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No card is required for the three-month Google tracking trial. You can also explore the demo and sample report before signing up. Review the billing interval and amount due before choosing a paid plan.",
  },
];

const SITE = "https://freeserp.com";

/** The page column. 1072px is the reference's container width. */
const WRAP = "mx-auto w-full max-w-[1072px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function TrackingSuitePage() {
  const url = `${SITE}/tracking-suite`;
  // Offers mirror the visible plan cards (monthly) plus Starter's annual price,
  // which the comparison quotes. No $0 offer: the free trial covers Google only.
  const offers = [
    {
      "@type": "Offer",
      name: `${STARTER.label} annual subscription`,
      price: (STARTER.annual * 12).toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: { "@type": "UnitPriceSpecification", billingDuration: "P1Y", price: (STARTER.annual * 12).toFixed(2), priceCurrency: "USD" },
    },
    ...CREDIT_PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.label} monthly subscription`,
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: { "@type": "UnitPriceSpecification", billingDuration: "P1M", price: p.price.toFixed(2), priceCurrency: "USD" },
    })),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: TITLE,
        description: META_DESCRIPTION,
        isPartOf: { "@id": `${SITE}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#app` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "FreeSERP SEO Tracking Software",
        description: META_DESCRIPTION,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": `${SITE}/#organization` },
        offers,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "SEO Tracking Software", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className={`ads-scope ${inter.className} w-full overflow-x-hidden`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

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
            <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-[var(--muted)]">
              <ol className="flex flex-wrap items-center justify-center gap-1.5">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="text-[var(--ink)]">
                  SEO Tracking Software
                </li>
              </ol>
            </nav>
            <span className="ads-tag">Google Search · Maps · YouTube · AI answers</span>

            <h1 className="ads-h1 mx-auto mt-6 max-w-[20ch]">
              SEO tracking software for rankings, traffic and leads
            </h1>

            <p className="ads-lead mx-auto mt-5 max-w-[60ch]">
              Compare search positions with clicks and visits. Connect Search Console and GA4 on a
              paid plan to see which landing pages generate leads or sales.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Cta placement="hero" label="Try Google tracking free" />
              <a
                href={SAMPLE_REPORTS.rank.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ads-btn ads-btn-lg ads-btn-ghost"
              >
                View sample report
              </a>
            </div>
            <p className="mt-4 text-[13.5px] font-medium">
              100 credits a month for 3 months · Manual Google checks · No card
            </p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">
              Paid plans add Maps, YouTube, AI tracking and scheduled checks.
            </p>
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
              <p className="mb-3 text-center text-[12.5px] text-[var(--muted)]">
                Example dashboard from a demo workspace with invented data — not a customer account.
              </p>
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

          {/* The definition, with the jump links under it. */}
          <div className={`${WRAP} mt-10`}>
            <div className="ads-card mx-auto max-w-[760px] p-7 text-left">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em]">What is SEO tracking?</h2>
              <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[var(--body)]">
                SEO tracking measures how your search visibility, traffic and business results change
                over time. Compare rankings and clicks with visits, leads or sales to decide which pages
                need work.
              </p>
            </div>
          </div>
          <nav aria-label="On this page" className={`${WRAP} mt-5`}>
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
          sub="SEO progress first — positions, clicks, visits and leads together — then one tracking question per tab: where you rank, where on the map you show up, whether your videos are found, and whether AI answers name you."
          tabs={[
            { label: "SEO progress", demo: <SeoProgressPreview /> },
            { label: "Google & Bing", demo: <RankTrackerDemo /> },
            { label: "Google Maps", demo: <GeoGridDemo /> },
            { label: "YouTube", demo: <YouTubeRankDemo /> },
            { label: "AI answers", demo: <AiAnswerDemo /> },
          ]}
        />

        {/* ── what SEO tracking covers ─────────────────────────────────────
            The topic, broken into its parts, each tied to the tool that does
            it. Honest about backlinks: counts only. */}
        <section id="coverage" className="scroll-mt-24 py-14 sm:py-20">
          <div className={WRAP}>
            <SectionHead tag="The topic" title="What SEO tracking covers" sub="Choose what you need to measure." />

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {COVERAGE.map((c) => (
                <div key={c.title} className="ads-card p-7">
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--body)]">{c.text}</p>
                  <p className="mt-3 text-[13.5px] font-medium">
                    <Link href={c.link.href} className="underline underline-offset-2">
                      {c.link.label} →
                    </Link>
                  </p>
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
            <SectionHead tag="Who it is for" title="Who uses SEO tracking?" />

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
              title="Tracking SEO performance across your website"
              sub="Rankings, visibility, clicks, impressions, engagement and site health together in one place. On paid plans, recurring checks run for you, so you spot what is changing and know where to focus next."
            />

            <p className="ads-note">
              Get 100 free credits a month for your first 3 months of Google rank tracking. Paid plans add
              Maps, YouTube and AI tracking — Starter is ${STARTER.price}/month.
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
              title="SEO tracking metrics"
              sub="Where each number comes from, how often to review it, and what to check next. A rank check records one search context; Search Console's average position summarizes your top result across impressions. Zero impressions or answers show as no data, not zero."
            />

            <div className="ads-card mt-12 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px] leading-[1.5]">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[13px] text-[var(--muted)]">
                    <th scope="col" className="px-5 py-4 font-medium">Metric</th>
                    <th scope="col" className="px-5 py-4 font-medium">Source / review</th>
                    <th scope="col" className="px-5 py-4 font-medium">What to check next</th>
                  </tr>
                </thead>
                <tbody>
                  {METRICS.map((m) => (
                    <tr key={m.metric} className="border-b border-[var(--line)] last:border-0 align-top">
                      <th scope="row" className="px-5 py-4 font-semibold">{m.metric}</th>
                      <td className="px-5 py-4 text-[var(--body)]">{m.source}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{m.next}</td>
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
              title="How to track SEO progress in 5 steps"
              sub="Tracking SEO performance is mostly discipline: a baseline, the same metrics every time, and a fixed rhythm for reading them."
            />

            <ol className="mx-auto mt-12 max-w-[760px] space-y-3">
              {SETUP_STEPS.map((s, i) => (
                <li key={s.title} className="ads-card flex gap-5 p-6">
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[15px] font-semibold text-white">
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
              <Cta placement="setup_steps" label="Try Google tracking free" />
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
              title="Free SEO tracking with Search Console and GA4"
              sub="Start with Google's dashboards. Add FreeSERP when you need consistent location checks, competitor comparisons or scheduled reporting."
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
                  <Point>Average position summarizes your top result across impressions; you can filter by country and device, not by a fixed city</Point>
                  <Point>No view of competitors, the Map Pack, YouTube or AI assistants</Point>
                </ul>
              </div>
              <div className="ads-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em]">What a tracker adds</h3>
                <ul className="mt-4 space-y-3">
                  <Point>A position per keyword, country, city and device, from a fixed location</Point>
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
              puts clicks and impressions next to your tracked positions. Clicks and sessions rarely match
              exactly: a person may click more than once or leave before analytics loads, and query privacy,
              dates and attribution differ — compare trends by landing page and country.
            </p>
          </div>
        </section>

        {/* ── tool comparison ──────────────────────────────────────────── */}
        <section id="compare" className="scroll-mt-24 pb-14 sm:pb-20">
          <div className={WRAP}>
            <SectionHead
              tag="Compare"
              title="Compare SEO tracking tools by use case"
              sub={`Public US pricing checked ${COMPARE_DATE}. Pricing and allowances vary by term, region and package.`}
            />
            <div className="ads-card mt-12 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-[14px] leading-[1.5]">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[13px] text-[var(--muted)]">
                    <th scope="col" className="px-5 py-4 font-medium">Tool or plan</th>
                    <th scope="col" className="px-5 py-4 font-medium">Best fit</th>
                    <th scope="col" className="px-5 py-4 font-medium">What you get</th>
                    <th scope="col" className="px-5 py-4 font-medium">Price and tradeoff · USD</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOL_ROWS.map((t) => (
                    <tr key={t.name} className="border-b border-[var(--line)] last:border-0 align-top">
                      <th scope="row" className="px-5 py-4 font-semibold">
                        <a
                          href={t.href}
                          {...(t.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                          className="underline underline-offset-2"
                        >
                          {t.name}
                        </a>
                      </th>
                      <td className="px-5 py-4 text-[var(--body)]">{t.fit}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{t.get}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{t.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-center text-[13px] text-[var(--muted)]">FreeSERP publishes this comparison.</p>
          </div>
        </section>

        {/* Same report as /rank-tracking-tools, framed for reporting ROI
            rather than as a rank-tracker feature. */}
        <SampleReport
          {...SAMPLE_REPORTS.rank}
          downloadOpensReport
          copy={{
            ...SAMPLE_REPORTS.rank.copy,
            title: "See a sample rank report",
            description:
              "Open an example of the rank report FreeSERP builds for a project, filled with example data. It covers rankings; the SEO progress view above is a preview with example figures.",
            download: "Open report to download PDF",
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
              sub="Try Google rank tracking free for 3 months: 100 credits each month for manual checks — up to 20 keyword checks — with no card. Paid plans add Maps, YouTube, AI tracking, scheduled checks and report exports. Prices below are billed monthly; annual billing and the Lite plan are on the pricing page."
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
                  label="Start free Google tracking"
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
                    <span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo billed monthly</span>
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
              Credits are shared across every tool: Google or YouTube 5 per keyword, Maps 35–1,475 per scan,
              AI 5–35 per answer. Top-ups are available on any paid plan. Individual plans have one login;
              white-label reporting needs a custom team plan.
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
              title="SEO tracking FAQs"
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
            <h2 className="ads-h2 mx-auto mt-6 max-w-[16ch]">Start with your Google rankings</h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              Run manual Google checks free for three months. Connect traffic data and add Maps, YouTube
              or AI tracking on a paid plan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Cta placement="final_cta" label="Start free Google tracking" />
              <Link href="/pricing" className="ads-btn ads-btn-lg ads-btn-ghost">
                Compare plans
              </Link>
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

/**
 * The suite's "SEO progress" tab: a static preview with illustrative figures —
 * not a customer, an integration result or a measurement. Kept as plain
 * markup (no state) until a real performance export exists.
 */
const PROGRESS = [
  { label: "Top 10 keywords", from: "12", to: "18", source: "Rank checks" },
  { label: "Google clicks", from: "400", to: "480", source: "Search Console" },
  { label: "Organic sessions", from: "360", to: "420", source: "GA4" },
  { label: "Lead form submissions", from: "12", to: "15", source: "GA4 key event" },
];

function SeoProgressPreview() {
  return (
    <div className="ads-card mx-auto max-w-[760px] p-6 text-left sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em]">SEO progress</h3>
        <span className="text-[12px] font-semibold tracking-[0.06em] text-[#3b7a2a] uppercase">
          Example data · preview
        </span>
      </div>
      <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">
        28 days vs. previous 28 days · Organic search · US
      </p>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {PROGRESS.map((p) => (
          <div key={p.label} className="rounded-[14px] bg-[var(--canvas)] p-4">
            <dt className="text-[13.5px] font-medium">{p.label}</dt>
            <dd className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">
              {p.from} → {p.to}
            </dd>
            <dd className="text-[12.5px] text-[var(--muted)]">{p.source}</dd>
          </div>
        ))}
      </dl>
      <h4 className="mt-6 text-[16px] font-semibold">What changed this month?</h4>
      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--body)]">
        Six more keywords reached the top 10. Organic search led to three more form submissions.
        Check which landing pages gained clicks, then review the forms on those pages.
      </p>
      <p className="mt-4 rounded-[12px] bg-[#eef6e6] px-4 py-3 text-[13.5px] font-medium">
        Next check · Compare landing pages by device
      </p>
      <p className="mt-4 text-[12.5px] text-[var(--muted)]">
        Illustrative figures — not a customer, an integration result or a measured outcome. Each source
        keeps its own window and refresh date; unmatched data shows as unavailable.
      </p>
    </div>
  );
}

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
