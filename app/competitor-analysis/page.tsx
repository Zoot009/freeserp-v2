import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Columns3,
  Download,
  FileText,
  Gauge,
  Layers,
  Link2,
  ListTree,
  MessageSquareText,
  Network,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { CREDIT_PLANS } from "@/app/pricing/PricingPlans";
import { RichText, plainText } from "@/components/site/RichText";
import { Cta } from "./Cta";
import { SignupPopup } from "./SignupPopup";
import "./ads.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { CompetitorDemo } from "@/components/demos/CompetitorDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /competitor-analysis — the paid-acquisition landing page for the Competitor
 * Analysis tool, told layer by layer.
 *
 * The fourth page in the ad family, and built on /ai-rank-tracker: same dark
 * hero band with the screenshot hanging off it, same tinted blocks, same timed
 * popup on scroll depth. What it sells is different enough to need its own
 * page — /tracking-suite sells the rank trackers, /audit-suite gives competitor
 * analysis one tab in a tool carousel, and neither has room for the thing that
 * actually makes this tool worth paying for: where every number in the
 * comparison comes from, and how the score weighs them.
 *
 * Those details are not decoration. They come from
 * freeserp-backend-v2/src/modules/competitor-analysis — lib/seoScore.ts blends
 * on-page 30% with off-page 70% and falls back to on-page alone when the
 * authority provider has nothing, lib/gaps.ts pre-computes every yours-vs-their-
 * average figure before the model is asked anything, ca.routes.ts caps an
 * analysis at ten competitor URLs, lib/access.ts is what makes chat paid-only
 * and the plan on-page-only past the free daily analysis, and credits/catalog.ts
 * prices a run at 25 credits and a chat message at 5. A landing page that
 * flattened all that into "we compare you with your competitors" would be
 * selling something less trustworthy than the product actually is.
 *
 * The whole page lives in this one file: copy and layout together, so a change
 * to a headline and the section it sits in is one edit in one place. The only
 * pieces outside are ./ads.css (Next needs CSS in a .css file) and the two
 * client islands, ./Cta and ./SignupPopup.
 *
 * It is otherwise a pure server component: no hooks, no state, no hydration.
 * The FAQ is a native <details> and the page ships as static HTML, which is
 * what keeps LCP low on a cold paid click.
 *
 * It renders inside the root layout, so Google Ads conversion tracking (gtag
 * AW-), GA4, GTM and first-party UTM capture are all inherited — no tag setup
 * needed for a new campaign beyond pointing the ad at this URL.
 */

// Inter, scoped to this page — the same typeface as /ai-rank-tracker, whose
// typographic system this page shares. The rest of the marketing site is
// Archivo.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Starter, named by name: Lite is cheaper, so no line on this page says
 * "from $9". Starter is $9 billed monthly, or $9/month billed as $108 a year.
 */
const STARTER = CREDIT_PLANS[0]!;
const STARTER_RUNS = STARTER.credits / 25;

/** Credits per analysis, from the backend's credits catalog (5 × CREDIT_PRICE_MULTIPLIER 5). */
const CREDITS_PER_ANALYSIS = 25;

const SITE = "https://freeserp.com";

const TITLE = "SEO Competitor Analysis Tool | Compare Pages | FreeSERP";
const META_DESCRIPTION = `Use FreeSERP’s SEO competitor analysis tool to compare one page with up to 10 rivals. Prioritize fixes. Starter is $${STARTER.annual}/mo billed annually for about ${STARTER_RUNS} runs.`;

const baseMetadata: Metadata = {
  title: TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "SEO competitor analysis tool",
    "competitor analysis",
    "SEO competitor analysis",
    "competitor analysis tool",
    "competitive audit",
    "competitive analysis",
    "competitor SEO audit",
    "SWOT analysis",
    "content gap analysis",
    "backlink comparison",
    "competitor benchmarking",
  ],
  alternates: { canonical: "/competitor-analysis" },
  openGraph: {
    title: TITLE,
    description: META_DESCRIPTION,
    url: "/competitor-analysis",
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
  return withSeoMeta("/competitor-analysis", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT — everything a marketer edits between campaigns lives in this block.

   Every claim has to be true of the product. The comparison rows come from
   freeserp-frontend-v2/components/competitor-comparison-table.tsx, the score
   weighting from competitor-analysis/lib/seoScore.ts, the gap list from
   lib/gaps.ts, the plan categories from ai/ai.service.ts, the limits from
   ca.routes.ts, the credit costs from the backend's credits/catalog.ts, and the
   prices from CREDIT_PLANS, imported rather than restated so this page can
   never quote a figure checkout does not honour.
   ══════════════════════════════════════════════════════════════════════════ */

type Shot = { src: string; width: number; height: number; alt: string };

/**
 * The screenshot comes from freeserp-dummy-pages — static pages that wear the
 * product's own stylesheet (freeserp-frontend-v2/app/dashboard.css, included
 * verbatim) and carry invented data. It is pixel-identical to the dashboard;
 * the figures in it are not measurements, and nothing on this page presents
 * them as any customer's results.
 *
 * Captured at 2× from the frame the page declares in its own class (.r4x3 is
 * 1120×840). The page is the crop, so there is nothing to trim.
 */
const HERO_SHOT: Shot = {
  src: "/shots/competitor-analysis.png",
  width: 2240,
  height: 1680,
  alt: "Example competitor analysis from a demo workspace with invented data, for the keyword waterproof rain jacket: the target page at position 3 beside three competing pages, with overall SEO score, title length, meta description, word count, keyword occurrences, H1 to H3 counts, images with alt text, internal links, domain authority and referring domains as rows, better and worse cells tinted",
};

/** What the hero screenshot is actually showing, said in four lines. */
const HERO_POINTS = [
  "Your page and the ones above it, side by side",
  "One score per page — on-page and off-page",
  "Every gap measured against their average",
  "25 credits an analysis, up to 10 rivals",
];

/** The strip under the hero headline: what a single run reads. */
const HERO_LAYERS: { icon: LucideIcon; label: string }[] = [
  { icon: Search, label: "SERP positions" },
  { icon: FileText, label: "On-page & content" },
  { icon: Gauge, label: "Speed & technical" },
  { icon: Network, label: "Links & authority" },
];

interface Layer {
  id: string;
  icon: LucideIcon;
  /** Where this layer sits on the blue ramp: panel wash and mark colour. */
  tint: string;
  dot: string;
  name: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  spec: { k: string; v: string }[];
}

/**
 * The four layers of the comparison, one panel each.
 *
 * Order follows the report itself — the on-page rows are at the top of the
 * table, off-page at the bottom — so a visitor who signs up finds the same four
 * in the same order.
 *
 * All four tints are blue and differ only in where they sit on the ramp — core
 * blue, cyan-blue, indigo-blue, deep blue. What keeps the run of four from
 * reading as one block repeated is the layout, not the hue: the copy and the
 * spec swap sides as you go down.
 */
const LAYERS: Layer[] = [
  {
    id: "content",
    icon: FileText,
    tint: "#ebf1ff",
    dot: "#0454ff",
    name: "Content & on-page",
    kicker: "What the page actually says",
    title: "Every on-page field, yours next to theirs",
    body: "Title, meta description, headings, word count, images and alt text, lists, FAQ blocks, tables of contents — read off the rendered page rather than guessed from a search snippet. Each check is one row: your number, then a column per competitor, with the strongest and weakest cells tinted so a gap is visible before you have read a single figure.",
    points: [
      "Title length, meta description, word count, readability",
      "H1 through H5 counts, and the keyword's placement in each",
      "Images, alt text, lists, FAQ section, table of contents, video",
      "Keyword in the title, H1, meta, URL and first 100 words",
    ],
    spec: [
      { k: "Read from", v: "The rendered page" },
      { k: "Renderer", v: "Headless browser, fetch fallback" },
      { k: "Shown as", v: "A row per check, a column per page" },
      { k: "In the score", v: "Part of the 30% on-page component" },
    ],
  },
  {
    id: "technical",
    icon: Gauge,
    tint: "#eef4ff",
    dot: "#4a8fff",
    name: "Speed & technical",
    kicker: "How the page behaves",
    title: "Lighthouse numbers on every page in the table",
    body: "Performance, SEO, accessibility and best-practices scores come from PageSpeed Insights lab data (mobile, measured at run time), next to LCP, TBT, CLS, FCP and TTFB — collected for their pages exactly as they are for yours. A page that times out shows as unavailable, which is not the same as slow. Schema markup is parsed out of the HTML too, so “they ship FAQ schema and you do not” is a row in the table rather than a hunch in a meeting.",
    points: [
      "Performance, SEO, accessibility and best-practices scores",
      "LCP, TBT, CLS, FCP and TTFB, page by page",
      "Schema markup detected and counted",
      "Security headers — HTTPS, HSTS, CSP, X-Frame-Options",
    ],
    spec: [
      { k: "Source", v: "PageSpeed Insights" },
      { k: "Collected for", v: "Your page and every rival" },
      { k: "If a page times out", v: "Unavailable, never estimated" },
      { k: "In the score", v: "Part of the 30% on-page component" },
    ],
  },
  {
    id: "internal-links",
    icon: Link2,
    tint: "#f5f6f8",
    dot: "#03155a",
    name: "Internal linking",
    kicker: "What your own site does to you",
    title: "The links pointing at the page you want to rank",
    body: "A second pass crawls each site in the analysis and counts what actually links to its ranking page, how many pages nothing links to at all, and what the anchor text says. That is different from the links counted on the page itself. It is the part of the gap a page-to-page comparison cannot see, and often the cheapest part to close.",
    points: [
      "Inbound internal links to each ranking page",
      "Orphan pages on your domain, named rather than counted",
      "Anchor text on internal and external links",
      "Your figures against the competitor average",
    ],
    spec: [
      { k: "Runs as", v: "A second pass after the crawl" },
      { k: "Scope", v: "Each site in the analysis" },
      { k: "Compared as", v: "Yours vs competitor average" },
      { k: "In the score", v: "No — planning evidence" },
    ],
  },
  {
    id: "authority",
    icon: Network,
    tint: "#dbe6ff",
    dot: "#2f6bff",
    name: "Off-page authority",
    kicker: "What the rest of the web says",
    title: "How backlinks and authority affect your FreeSERP score",
    body: "Domain authority, page authority and backlink counts come from a third-party provider — they are provider metrics, not Google's — for every domain in the table, to the whole domain and to the exact ranking page. FreeSERP's score gives them 70%, which is our own estimate, and the plan leads with an authority gap when one exists rather than blaming a title tag.",
    points: [
      "Domain authority and page authority, 0–100 (provider metrics)",
      "Backlinks to the domain and to the exact ranking page",
      "70% of FreeSERP's score — our weighting, not Google's",
      "No data for a URL shows as unavailable, never a guess",
    ],
    spec: [
      { k: "Source", v: "Backlink authority provider" },
      { k: "Covers", v: "Domain and ranking page" },
      { k: "Weight", v: "70% of the score" },
      { k: "If unavailable", v: "Score falls back to on-page" },
    ],
  },
];

/** The same four layers, as one table — the provenance the blocks cannot show. */
const PROVENANCE: {
  id: string;
  name: string;
  reads: string;
  source: string;
  scored: boolean;
  scoredNote: string;
}[] = [
  {
    id: "serp",
    name: "SERP position",
    reads: "Where each page ranks for the keyword",
    source: "Your latest rank check",
    scored: false,
    scoredNote: "No — it is the reason for the run",
  },
  {
    id: "content",
    name: "Content & on-page",
    reads: "Title, meta, headings, keyword placement, media",
    source: "Rendered page crawl",
    scored: true,
    scoredNote: "Yes — part of the 30% on-page component",
  },
  {
    id: "technical",
    name: "Speed & technical",
    reads: "Lighthouse scores, LCP, TBT, CLS, schema",
    source: "PageSpeed Insights",
    scored: true,
    scoredNote: "Yes — part of the same 30%",
  },
  {
    id: "internal-links",
    name: "Internal linking",
    reads: "Inbound links to the ranking page, orphan pages, anchor text",
    source: "Separate crawl of each site",
    scored: false,
    scoredNote: "No — planning evidence outside the score",
  },
  {
    id: "authority",
    name: "Off-page authority",
    reads: "Domain and page authority, backlink counts",
    source: "Backlink authority provider",
    scored: true,
    scoredNote: "Yes — 70% when available",
  },
];

/** What lands when an analysis finishes. */
const DELIVERABLES = [
  {
    icon: Target,
    title: "One score per page",
    text: "On-page checks blended with domain and page authority into a single 0–100 number, graded A+ down to F. The same formula runs on your page and on theirs, so the two are actually comparable.",
  },
  {
    icon: Columns3,
    title: "The side-by-side table",
    text: "Every check as a row and every page as a column, grouped into on-page and off-page, with the best and worst cell in each row tinted. It is the artefact you screenshot into a deck.",
  },
  {
    icon: BarChart3,
    title: "Gaps benchmarked against their average",
    text: "Word count, headings, images, links, readability, speed and authority — your figure beside the competitor average, computed before the model is asked anything. Pages with no data are left out of the average, and more words or headings don't automatically win.",
  },
  {
    icon: ListTree,
    title: "A prioritised action plan",
    text: "Tasks sorted high, medium and low across on-page, content, technical, internal linking, user experience, security and off-page. Every task carries the number behind it and the result to expect.",
  },
  {
    icon: Sparkles,
    title: "What you already do well",
    text: "Strengths are listed too, and a category with nothing real to fix is left out entirely. A plan that invents a problem for every heading is a plan you stop believing on the second read.",
  },
  {
    icon: MessageSquareText,
    title: "Questions, answered in context",
    text: "A chat that already has the crawl, the gaps and the plan in front of it, scoped to whichever category you are reading. Paid plans only, at 5 credits a message — not included in the analysis price.",
  },
];

/** "When to run one" — the moments an SEO competitor analysis earns its credits. */
const WHEN_TO_RUN = [
  {
    title: "A new site or page",
    text: "Before you write, see how the pages already ranking for the keyword are built and how much authority they carry. Next: turn the gaps into an outline.",
  },
  {
    title: "Planning strategy",
    text: "Run it on the terms you are close on to see which gaps are content you can write this week and which are authority that will take months. Next: pick the keywords where the gap is content.",
  },
  {
    title: "Rankings dropped",
    text: "When a position slips, compare the page with the ones now above it to see whether they changed, or you did. Next: rerun and compare the dates.",
  },
  {
    title: "A rival overtook you",
    text: "Put the page that passed you beside yours, row by row, and find the specific differences rather than guessing at an algorithm update. Next: a direct comparison of the two pages.",
  },
];

/**
 * The two AI-search tools, described only as far as the backend backs it:
 * llm-tracker (ChatGPT, Gemini, Perplexity, Claude; competitorsMentioned /
 * competitorsCited) and aeo-audit (ENGINE_UNITS: five engines, ten questions,
 * the domains cited instead).
 */
const AI_TOOLS: { icon: LucideIcon; href: string; title: string; text: string; cta: string }[] = [
  {
    icon: Sparkles,
    href: "/ai-rank-tracker",
    title: "AI Rank Tracker",
    text: "“Which brands do AI answers mention for waterproof hiking boots?” Asks ChatGPT, Claude, Gemini and Perplexity your buyers' questions on a schedule and records whether your brand and each competitor you list is named, linked, or both. 5–35 credits an answer.",
    cta: "Track competitor mentions in AI answers",
  },
  {
    icon: Search,
    href: "/aeo-geo-audit",
    title: "AEO & GEO audit",
    text: "“Which buying guides get cited instead of ours?” A separate audit that puts ten customer questions to the engines you pick and lists the domains cited instead of you. From 105 credits with one engine.",
    cta: "See which competitor pages AI cites",
  },
];

/**
 * Answers the PDF's comparison names. RankThrottle was in the handoff but its
 * site and pricing couldn't be found on PRICES_CHECKED, so it is left out.
 */
const PRICES_CHECKED = "December 16, 2026";
const TOOLS: { name: string; href: string; question: string; output: string; cost: string }[] = [
  {
    name: "FreeSERP",
    href: "/pricing",
    question: "What can I improve on this URL for one keyword?",
    output: "Compare up to ten rivals, with an internal link review and prioritized tasks.",
    cost: `Starter $${STARTER.price}/mo billed monthly, or $${STARTER.annual * 12}/year. About ${STARTER_RUNS} runs with all ${STARTER.credits} credits.`,
  },
  {
    name: "SE Ranking",
    href: "https://seranking.com/pricing/",
    question: "Which keywords, traffic sources and ads explain a rival’s broader search presence?",
    output: "Domain research across SEO, paid search and AI visibility. Useful for market and keyword discovery.",
    cost: "Core $103.20/mo billed annually or $129 monthly. This covers a broader suite.",
  },
  {
    name: "Semrush",
    href: "https://www.semrush.com/prices/",
    question: "Which channels, audiences and competitors should I investigate?",
    output: "Research across traffic, keyword overlap, advertising and AI search. Compare the relevant modules.",
    cost: "Check the current package for your workflow.",
  },
];

/** The shapes of keyword this tool is actually won and lost on. */
const CHIPS = [
  "best project management software",
  "waterproof rain jacket",
  "crm for small teams",
  "seo agency in austin",
  "alternatives to [competitor]",
  "[category] pricing",
  "how to [job your product does]",
  "best [product] for beginners",
  "[service] near me",
  "[competitor] vs [you]",
];

const STEPS = [
  {
    n: "01",
    title: "Choose a page and a keyword",
    text: "Pick the page you want ranking, the keyword and the search context — country and device. Starting from a tracked keyword shows each page's latest position beside it.",
  },
  {
    n: "02",
    title: "Select the competing results",
    text: "Select up to ten relevant results from the live search, or paste URLs. Your own domain and duplicates are filtered out. Choose pages that answer the same question as yours.",
  },
  {
    n: "03",
    title: "Review the biggest evidence-backed gap",
    text: "Every page is read the same way and each gap is shown against the rival average. Start with the gap that has real evidence behind it, not the longest list.",
  },
  {
    n: "04",
    title: "Fix, then rerun under the same conditions",
    text: "Assign the fix, record the date, then rerun with the same keyword and market and compare. A rerun is charged like a new analysis, 25 credits.",
  },
];

const STATS = [
  { value: "10", label: "rivals at most in one analysis" },
  { value: "25", label: "credits per run" },
  { value: "7", label: "action categories" },
  { value: "$9", label: "Starter: 500 credits a month, billed monthly or $108/year" },
];

const BENEFITS = [
  {
    icon: Share2,
    title: "Send the client a link",
    text: "Every report has a share link that opens without an account and carries your agency name. The comparison does the arguing before the call starts.",
  },
  {
    icon: Download,
    title: "Export CSV, JSON or Markdown",
    text: "The live table exports to CSV, JSON or Markdown, so it lands in your reporting stack or straight into a content brief instead of behind our login.",
  },
  {
    icon: RefreshCw,
    title: "Re-run after you ship",
    text: "Re-run the whole analysis, or recrawl a single domain when only one page moved — each is charged like an analysis, 25 credits. The report shows when it was run.",
  },
  {
    icon: Layers,
    title: "Wired into your projects",
    text: "Run it from a tracked keyword and the score lands back on that keyword in your project, beside its position history — no separate tool to remember.",
  },
  {
    icon: ShieldCheck,
    title: "How missing data works",
    text: "Authority the provider does not have shows as unavailable and the score falls back to the on-page score rather than guessing. A page that times out is unavailable, not slow.",
  },
  {
    icon: Wallet,
    title: "One credit balance",
    text: "On paid plans, the same credits also run rank tracking, AI visibility, site audits and keyword research, so an analysis comes out of the balance you already have.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "Manual checks and rank history",
  "100 credits a month for your first 3 months",
  "No credit card required",
];

const PAID_POINTS = [
  "Competitor analysis, up to 10 rivals",
  "The full plan, every category",
  "Internal link review",
  "Chat about the report (5 credits a message)",
  "Cancel anytime",
];

const FAQS = [
  {
    q: "What is SEO competitive analysis?",
    a: "It’s a comparison of your page with other results for the same search. You can use differences in content, technical performance and links to choose a practical next step.",
  },
  {
    q: "How do I check my page against competitors?",
    a: "Choose one URL and one keyword. Select the competing results, compare the same metrics on every page and assign the most useful fix. Rerun after the change to see what improved.",
  },
  {
    q: "How can I find competitor keywords for free?",
    a: "Start with a query your customers use. Run it in the free [SERP checker](/serp-checker) and record the domains that appear repeatedly across related searches. This checks known terms. Broader keyword discovery uses paid [Keyword Research](/keyword-research).",
  },
  {
    q: "How much does competitor analysis cost?",
    a: `A FreeSERP run costs ${CREDITS_PER_ANALYSIS} credits. Starter is $${STARTER.annual}/mo billed annually ($${STARTER.annual * 12}/year) or $${STARTER.price} billed monthly, enough for about ${STARTER_RUNS} runs if all ${STARTER.credits} monthly credits go here. SE Ranking Core covers broader research at $103.20/mo billed annually. See the dated comparison.`,
  },
  {
    q: "Is there a free SEO competitor analysis tool here?",
    a: "You can explore the demo and open a sample report for free. An analysis of your own URL requires a paid plan. The free trial covers Google rank tracking.",
  },
  {
    q: "Do I need a credit card?",
    a: "You can explore the demo and the sample report without a card. Choose a paid plan to run a live competitor comparison. Review the billing period and charge at checkout.",
  },
  {
    q: "How many competitors can I compare?",
    a: `Select up to ten rival pages for one keyword or paste their URLs. Choose pages that answer the same question as yours. The analysis costs ${CREDITS_PER_ANALYSIS} credits whether you choose one or ten.`,
  },
  {
    q: "What does the score mean?",
    a: "FreeSERP combines on-page checks (30%) and authority data (70%). If authority is unavailable, you’ll see an on-page-only score. It helps prioritize a review and cannot predict your Google position.",
  },
  {
    q: "Can I compare competitors in AI answers?",
    a: "Use [AI Rank Tracker](/ai-rank-tracker) for mentions and citations over time. The [AEO & GEO audit](/aeo-geo-audit) shows which pages AI answers cite instead of yours. These run separately from the Google results comparison.",
  },
  {
    q: "What can I share with a client?",
    a: "Share a report link or export the table as CSV, JSON or Markdown. Every analysis includes the internal link findings and a prioritized action plan.",
  },
  {
    q: "Why run a competitive audit?",
    a: "To find what sets you apart and what is missing. A good audit shows the differentiators worth leaning on, exposes SEO gaps in content, technical health and links, and benchmarks you against the pages you compete with so you know whether you are genuinely behind or simply on par. It also moves the debate from opinions to numbers.",
  },
  {
    q: "What types of competitor analysis are there?",
    a: "The common ones are a traffic analysis (where competitors' visitors come from), a content analysis (which topics they cover and how well each page is optimised), a pricing analysis and an SEO analysis of on-page, technical and link signals. FreeSERP's competitor analysis covers the SEO side for one keyword at a time. Traffic, keyword-portfolio and paid-search research need a domain-level tool.",
  },
  {
    q: "What should I compare between my site and a competitor's?",
    a: "On the page: title, meta description, headings, word count, keyword placement, images and alt text, and content formats such as FAQs, lists and video. Technically: page speed, Core Web Vitals, schema markup and security headers. Structurally: the internal links pointing at the page. Off-page: domain authority, page authority and backlinks.",
  },
  {
    q: "What does the competitor analysis actually do?",
    a: "It takes one keyword, your page and the pages ranking around you, crawls all of them the same way, and lays every check side by side: title, meta description, headings, word count, keyword placement, images and alt text, internal and external links, Lighthouse scores, Core Web Vitals, schema markup, security headers, domain authority, page authority and backlinks. Then it writes a prioritised action plan out of the differences.",
  },
  {
    q: "How do I choose who to compare against?",
    a: "Start with the pages chasing the same keyword and the same audience as yours, then add ones that overlap only partly, such as a marketplace or a publisher. Type the keyword and FreeSERP pulls the live search results so you can tick the pages actually ranking for it, or paste URLs yourself — up to 10 in a single analysis. Your own domain is filtered out of the list, subdomains included.",
  },
  {
    q: "Is the action plan just generic SEO advice?",
    a: "No. Every yours-versus-their-average gap is computed from the crawl before the model is asked anything, and the plan is instructed to cite those real numbers — “your page has 1,840 words against a competitor average of 2,880” — to give a target for each one, and to leave a whole category out when there is genuinely nothing to fix there.",
  },
  {
    q: "How does a SWOT analysis fit into a competitor analysis?",
    a: "The comparison table fills in most of a SWOT for one keyword. Rows where you lead are strengths, rows where you trail are weaknesses, gaps every competitor leaves open are opportunities, and a rival with far more authority behind it is the threat to plan around. Add what a crawl cannot see — pricing, reviews, brand reputation — and you have the full grid.",
  },
  {
    q: "How often should I run a competitor analysis?",
    a: "Re-run it after you ship changes, to see whether the gap closed, and on a regular rhythm — monthly or quarterly for the keywords that matter most — because competitors rewrite pages and new ones enter the results. Each rerun is 25 credits, so compare under the same keyword and market.",
  },
];

/** The page column. 1139px, matching /ai-rank-tracker. */
const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function CompetitorAnalysisPage() {
  const url = `${SITE}/competitor-analysis`;
  // Offers mirror the visible plan cards (monthly) plus Starter's annual price,
  // which the copy quotes. No $0 offer: the free plan doesn't run this tool.
  const offers = [
    {
      "@type": "Offer",
      name: `${STARTER.label} annual subscription`,
      price: (STARTER.annual * 12).toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: (STARTER.annual * 12).toFixed(2),
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
    },
    ...CREDIT_PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.label} monthly subscription`,
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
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
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Audit Suite", item: `${SITE}/audit-suite` },
          { "@type": "ListItem", position: 3, name: "Competitor Analysis", item: url },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "FreeSERP SEO Competitor Analysis Tool",
        description: META_DESCRIPTION,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": `${SITE}/#organization` },
        offers,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
        })),
      },
    ],
  };

  return (
    <div className={`cmpa-scope ${inter.className} w-full overflow-x-hidden`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Nav />

      <main>
        {/* ── hero ─────────────────────────────────────────────────────────
            A full-bleed near-black band with the screenshot hanging off the
            bottom of it. The band is what makes this campaign visually its own
            page, and it lets the one product shot — a light, dense comparison
            table — sit at the centre of the frame with real contrast behind it
            rather than white on white. */}
        <section
          id="top"
          className="cmpa-band cmpa-on-dark pt-28 pb-[190px] sm:pt-36 sm:pb-[240px]"
        >
          <div className={`${WRAP} text-center`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-white/70">
              <ol className="flex flex-wrap items-center justify-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-white hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <Link href="/audit-suite" className="hover:text-white hover:underline">
                    Audit Suite
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="text-white">
                  Competitor Analysis
                </li>
              </ol>
            </nav>
            <a href="#report-includes" className="cmpa-eyebrow">
              <b>New</b>
              Every gap comes back as a prioritised task
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            {/* Half the headline in the gradient — the page's one loud
                moment, and the only place on the band where the ramp appears
                as type rather than as atmosphere. */}
            <p className="mt-7 text-[13px] font-semibold tracking-[0.08em] text-white/70 uppercase">
              One keyword • Up to 10 rivals
            </p>
            <h1 className="cmpa-h1 mx-auto mt-3 max-w-[20ch] text-white">
              SEO Competitor Analysis Tool{" "}
              <span className="cmpa-grad-text">for Page-by-Page Comparisons</span>
            </h1>

            <p className="cmpa-lead mx-auto mt-6 max-w-[62ch]">
              See how your page compares with the results above it for one keyword. Check content,
              speed and backlinks side by side, then get an internal link review and a prioritized
              action plan.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Cta placement="hero" label="Compare my page" />
              <a
                href={SAMPLE_REPORTS.competitor.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cmpa-btn cmpa-btn-lg cmpa-btn-ghost"
              >
                View sample report
              </a>
            </div>
            <p className="mt-4 text-[13px] text-white/60">
              A live comparison uses {CREDITS_PER_ANALYSIS} credits on a paid plan. Explore the sample
              without signing up.
            </p>

            {/* What one run reads, named. The claim of this page is breadth of
                evidence, so the four layers are stated once at full size here
                rather than left to the section headings further down. */}
            <ul className="mt-11 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {HERO_LAYERS.map((l) => (
                <li
                  key={l.label}
                  className="flex items-center gap-2.5 text-[15px] font-medium text-white/80"
                >
                  <span className="cmpa-hero-layer">
                    <l.icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
                  </span>
                  {l.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The screenshot straddles the band and the canvas. `relative` is load
            bearing: the band above is positioned, and a static sibling would
            paint underneath it. */}
        <div className={`${WRAP} cmpa-shot-glow relative z-10 -mt-[150px] sm:-mt-[190px]`}>
          <Shot
            src={HERO_SHOT.src}
            alt={HERO_SHOT.alt}
            width={HERO_SHOT.width}
            height={HERO_SHOT.height}
            sizes="(max-width: 1180px) 100vw, 1075px"
            label="app.freeserp.com/dashboard/competitor-analysis"
            priority
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_POINTS.map((p) => (
              <div
                key={p}
                className="flex items-start gap-2.5 rounded-[14px] border border-[#eaeaea] bg-white px-4 py-3.5 text-[14px] leading-[1.4] font-medium"
              >
                <Check className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.6} />
                {p}
              </div>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-[72ch] text-center text-[13px] text-[var(--muted)]">
            Example analysis from a demo workspace with invented data — not a customer account. The
            target page ranks #3, shown beside three competing pages for one keyword.
          </p>
        </div>

        <DemoSection
          title="Try the SEO competitor analysis demo"
          sub="A separate example with invented data. Pick a row to see where you trail and the rival average; the gap filter shows only the rows you trail on."
        >
          <CompetitorDemo detailed />
        </DemoSection>

        {/* ── definition ───────────────────────────────────────────────────
            What the term means, when to reach for it, and which kind of
            competitor analysis this page sells — page-level, not domain-level. */}
        <section id="what" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Basics"
              name="Definition"
              title="What is SEO competitor analysis?"
              sub="SEO competitor analysis compares your page with the results competing for the same search. It helps you find gaps in content, performance and links so you can decide what to change first."
            />

            <h3 className="cmpa-h3 mt-14 text-center">When to run one</h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHEN_TO_RUN.map((w) => (
                <div key={w.title} className="cmpa-card p-7">
                  <h4 className="text-[17px] font-semibold tracking-[-0.5px]">{w.title}</h4>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{w.text}</p>
                </div>
              ))}
            </div>

            <div className="cmpa-soft mt-4 px-8 py-7">
              <p className="text-[17px] font-semibold tracking-[-0.5px]">
                Page-level vs. domain-level analysis
              </p>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--body)]">
                &ldquo;What does the boots page above mine explain better?&rdquo; Compare the two pages —
                that&rsquo;s this tool. &ldquo;Which search terms bring shoppers to that store?&rdquo; Use a
                domain research tool for traffic estimates, keyword portfolios and paid search; that
                data sits outside this report.
              </p>
              <p className="mt-3 text-[14.5px]">
                <a href="#compare-tools" className="font-semibold text-[var(--accent)]">
                  Compare SEO competitor analysis tools →
                </a>
              </p>
            </div>

            <div id="compare-tools" className="scroll-mt-24 pt-16">
              <h3 className="cmpa-h3 text-center">Compare SEO competitor analysis tools</h3>
              <div className="cmpa-table-scroll mt-8">
                <table className="cmpa-table">
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">A useful question</th>
                      <th scope="col">Output to compare</th>
                      <th scope="col">Cost context · USD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOOLS.map((t) => (
                      <tr key={t.name}>
                        <th scope="row">
                          <a
                            href={t.href}
                            {...(t.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                            className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
                          >
                            {t.name}
                          </a>
                        </th>
                        <td>{t.question}</td>
                        <td>{t.output}</td>
                        <td>{t.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-center text-[13px] text-[var(--muted)]">
                FreeSERP publishes this comparison. Prices checked {PRICES_CHECKED}. Plan features, usage
                limits and billing periods vary.
              </p>
            </div>
          </div>
        </section>

        {/* ── the four layers ───────────────────────────────────────────────
            The centre of the page. One tinted panel per layer, each a step
            along the blue ramp, with the copy and the provenance spec swapping
            sides as you go down so four blocks of the same shape do not read
            as one block printed four times. */}
        <section id="compares" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="The layers"
              title="What to compare in an SEO competitor analysis"
              sub="Content, technical performance, internal links and authority — each read from a named source and lined up the same way once it is in."
            />
            <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[14px] font-medium">
              <a href="#content" className="text-[var(--accent)]">Content</a>
              <a href="#technical" className="text-[var(--accent)]">Technical performance</a>
              <a href="#internal-links" className="text-[var(--accent)]">Internal links</a>
              <a href="#authority" className="text-[var(--accent)]">Authority</a>
              <a href="#method" className="text-[var(--accent)]">Full scoring method</a>
            </p>
          </div>

          <div className={`${WRAP} mt-14 space-y-5`}>
            {LAYERS.map((l, i) => (
              <article
                key={l.id}
                id={l.id}
                className="cmpa-layer scroll-mt-24 p-7 sm:p-10"
                style={{ "--tint": l.tint, "--dot": l.dot } as React.CSSProperties}
              >
                {/* Odd panels put the spec on the left. `order` rather than a
                    reversed grid, so the DOM — and therefore the reading order
                    on a phone, where this collapses to one column — is always
                    copy first, spec second.
                    The track sizes have to flip with it. `order` only changes
                    which track an item lands in, so leaving the template alone
                    would hand the spec the 1.15fr track on every reversed panel
                    and the table would come out ~140px wider than the ones
                    opposite it. Mirroring the template keeps the copy on 1.15fr
                    and the spec on 0.85fr whichever side each is on. */}
                <div
                  className={`grid gap-9 lg:gap-14 ${
                    i % 2 ? "lg:grid-cols-[0.85fr_1.15fr]" : "lg:grid-cols-[1.15fr_0.85fr]"
                  }`}
                >
                  <div className={i % 2 ? "lg:order-2" : undefined}>
                    <div className="flex items-center gap-4">
                      <span className="cmpa-layer-mark">
                        <l.icon className="h-[23px] w-[23px]" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block text-[19px] font-semibold tracking-[-0.6px]">
                          {l.name}
                        </span>
                        <span className="block text-[13.5px] text-[var(--muted)]">{l.kicker}</span>
                      </span>
                    </div>

                    <h3 className="cmpa-h3 mt-7">{l.title}</h3>
                    <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--body)]">{l.body}</p>
                  </div>

                  {/* The spec and the checklist share the second column. Four
                      spec rows on their own left half a panel of dead space
                      under them; carrying the points across balances the two
                      columns to within a line or two of each other and gives
                      the split a meaning — prose on one side, facts on the
                      other. */}
                  <div className={i % 2 ? "lg:order-1" : undefined}>
                    <dl className="cmpa-spec">
                      {l.spec.map((s) => (
                        <div key={s.k}>
                          <dt>{s.k}</dt>
                          <dd>{s.v}</dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-7 space-y-3">
                      {l.points.map((p) => (
                        <Point key={p}>{p}</Point>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── provenance ───────────────────────────────────────────────────
            Four panels can each be honest and still leave the obvious question
            unanswered: where did this number come from, and does it move the
            score. This is that, on one screen. */}
        <section id="method" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Sources"
              name="Where it comes from"
              title="How the SEO competitor analysis score works"
              sub="FreeSERP score = 0.30 × on-page + 0.70 × authority. Example from the sample report: 0.30 × 56 + 0.70 × 34 = 40.6 before display rounding. When no authority data exists for a URL, the score is the on-page score alone — 56 here. This is FreeSERP's estimate, not Google's formula."
            />

            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Layer</th>
                    <th scope="col">What it reads</th>
                    <th scope="col">Collected from</th>
                    <th scope="col">In the overall score</th>
                  </tr>
                </thead>
                <tbody>
                  {PROVENANCE.map((row) => (
                    <tr key={row.id}>
                      <th scope="row">{row.name}</th>
                      <td>{row.reads}</td>
                      <td>{row.source}</td>
                      <td className={row.scored ? "cmpa-yes" : "cmpa-no"}>{row.scoredNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-center text-[13px] text-[var(--muted)]">
              The internal-link pass counts links into each ranking page from a separate crawl of its
              site — different from the links counted on the page itself — and informs the plan, not the
              score.
            </p>
          </div>
        </section>

        {/* ── what you get back ────────────────────────────────────────── */}
        <section id="report-includes" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Output"
              name="What you get back"
              title="What your SEO competitor analysis report includes"
              sub="The comparison is the evidence. The plan is the part that tells you which row to go and fix first."
            />
            <p className="mt-5 text-center text-[14.5px]">
              <a href="#report" className="font-semibold text-[var(--accent)]">
                Open the sample report ↓
              </a>
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DELIVERABLES.map((d) => (
                <div key={d.title} className="cmpa-card p-7">
                  <span className="cmpa-icon">
                    <d.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{d.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{d.text}</p>
                </div>
              ))}
            </div>
            <div className="cmpa-soft mx-auto mt-6 max-w-[900px] px-7 py-6">
              <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--muted)] uppercase">
                Example action · illustrative
              </p>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                The sample boots page has <b>3 incoming internal links</b> against a rival average of{" "}
                <b>27</b>. Task (high priority): add relevant links from the boots category page and the
                care guide. Next check: recrawl and confirm both links.
              </p>
            </div>
          </div>
        </section>

        {/* ── keyword shapes ───────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Keywords"
              name="What to run it on"
              title="Which keyword should I compare?"
              sub="Not the ones you already own and not the ones you will never touch — the ones where you are on page one and someone else is above you."
            />
            <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] font-medium">
              <Link href="/serp-checker" className="text-[var(--accent)]">
                Check a known query for free →
              </Link>
              <Link href="/keyword-research" className="text-[var(--accent)]">
                Discover related keywords →
              </Link>
            </p>
            <div className="mx-auto mt-11 flex max-w-[900px] flex-wrap justify-center gap-2.5">
              {CHIPS.map((c) => (
                <span key={c} className="cmpa-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── how it works ─────────────────────────────────────────────── */}
        <section id="how" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Setup"
              name="How it works"
              title="How to do SEO competitor analysis in four steps"
              sub="Page and keyword, competitors, the evidence-backed gap, then fix and rerun — the last step repeats, because a comparison is only useful if you keep it current."
            />

            <div className="cmpa-steps mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.n} className="cmpa-card flex flex-col p-7">
                  <span className="cmpa-step-n">{s.n}</span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── stats ────────────────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="cmpa-on-dark cmpa-ink-panel cmpa-panel grid grid-cols-2 gap-y-10 px-8 py-12 sm:px-12 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[40px] leading-none font-semibold tracking-[-1.5px] sm:text-[52px]">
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

        {/* ── benefits ─────────────────────────────────────────────────── */}
        <section id="why" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Why"
              name="One platform"
              title="Share and export SEO competitor analysis reports"
              sub="Send the report link, export the table, and run it again once the work is done. The sample on this page is fictional; your own reports stay private to your account until you share them."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="cmpa-card p-7">
                  <span className="cmpa-icon">
                    <b.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI search ────────────────────────────────────────────────────
            The comparison reads Google's results. Who the AI assistants name
            and cite is measured by two other tools; this points at them. */}
        <section id="ai-search" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="AI search"
              name="Beyond the SERP"
              title="Competitor analysis for AI search"
              sub="This page shows who outranks your page on Google. AI answers are a different question: an answer can name a brand without linking to it, or cite a page without naming the brand. Each is measured by its own tool, with its own cost."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {AI_TOOLS.map((t) => (
                <div key={t.href} className="cmpa-card flex flex-col p-7">
                  <span className="cmpa-icon">
                    <t.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{t.title}</h3>
                  <p className="mt-2 mb-5 text-[14.5px] leading-[1.6] text-[var(--body)]">{t.text}</p>
                  <a
                    href={t.href}
                    className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--accent)]"
                  >
                    {t.cta}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SampleReport
          {...SAMPLE_REPORTS.competitor}
          downloadOpensReport
          copy={{
            ...SAMPLE_REPORTS.competitor.copy,
            title: "SEO competitor analysis report sample",
            description:
              "Open a full sample report with fictional data: one keyword, a page against the pages outranking it, scored check by check, with the gaps turned into a prioritised plan. Its rows — title, meta description, word count, Core Web Vitals, inbound internal links, domain and page authority, backlinks — also work as a checklist for any SEO competitor analysis.",
            download: "Open report to download PDF",
            note: "Fictional example data — opens in a new tab, no sign-up needed. Every analysis includes the internal link review and the action plan. Running your own needs a paid plan.",
          }}
          spacing="pb-20 sm:pb-28"
        />

        {/* ── pricing ──────────────────────────────────────────────────────
            Prices come from CREDIT_PLANS. An analysis is 25 credits whatever it
            crawls, so a balance divides cleanly into runs — the same arithmetic
            the credit catalog uses. */}
        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Choose the plan that fits"
              sub="Competitor analysis is on paid plans, billed monthly below, on one balance with rank tracking, AI visibility, audits and keyword research. Annual billing (Starter $108/year) is on the pricing page. Free covers Google rank tracking only."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <article className="cmpa-card flex flex-col p-7">
                <h3 className="text-[15px] font-semibold">Free</h3>
                <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">Google rank tracking only</p>
                <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
                  $0<span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
                </p>
                <p className="mt-2 text-[12.5px] text-[var(--muted)]">
                  100 credits for Google rank checks
                </p>
                <Cta
                  placement="pricing_free"
                  label="Try Google rank tracking"
                  size="sm"
                  variant="ghost"
                  arrow={false}
                  className="mt-6 w-full"
                />
                <p className="mt-7 mb-4 text-[12.5px] font-semibold">Features included:</p>
                <ul className="space-y-3">
                  {FREE_POINTS.map((p) => (
                    <Point key={p}>{p}</Point>
                  ))}
                </ul>
              </article>

              {CREDIT_PLANS.map((plan) => (
                <article
                  key={plan.slug}
                  className={`relative flex flex-col p-7 ${plan.popular ? "cmpa-panel cmpa-ink-soft" : "cmpa-card"}`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-white uppercase">
                      Popular
                    </span>
                  )}
                  <h3 className="text-[15px] font-semibold">{plan.label}</h3>
                  <p
                    className={`mt-1.5 text-[13.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}
                  >
                    {plan.who}
                  </p>
                  <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
                    ${plan.price}
                    <span
                      className={`ml-1 text-[14px] font-normal ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}
                    >
                      /mo billed monthly
                    </span>
                  </p>
                  <p
                    className={`mt-2 text-[12.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}
                  >
                    {plan.credits.toLocaleString()} credits a month — about{" "}
                    {(plan.credits / CREDITS_PER_ANALYSIS).toLocaleString()} analyses if you use all your credits here
                  </p>
                  <Cta
                    placement={`pricing_${plan.slug}`}
                    label="Get started"
                    size="sm"
                    variant={plan.popular ? "primary" : "ghost"}
                    arrow={false}
                    className="mt-6 w-full"
                  />
                  <p className="mt-7 mb-4 text-[12.5px] font-semibold">Features included:</p>
                  <ul className="space-y-3">
                    {PAID_POINTS.map((p) => (
                      <Point key={p} onDark={plan.popular}>
                        {p}
                      </Point>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* The plans are credit bundles, and "how many do I need" is the
                question they leave behind — here it is unusually easy to answer,
                because an analysis is a flat price whatever it crawls. */}
            <div className="cmpa-soft mt-4 flex flex-wrap items-center justify-between gap-5 px-8 py-7">
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.5px]">
                  Not sure how many analyses you need?
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.55] text-[var(--body)]">
                  An analysis is 25 credits however many competitors go into it: 500 ÷ 25 = 20 analyses
                  if you spend all your Starter credits here. Chat messages (5 credits) and other tools
                  use the same balance. Tell us how many keywords you want to work and we will size the
                  balance for you.
                </p>
              </div>
              <a
                href="mailto:support@freeserp.com"
                className="cmpa-btn cmpa-btn-sm cmpa-btn-ink shrink-0"
              >
                Contact us
              </a>
            </div>
          </div>
        </section>

        {/* ── faq ──────────────────────────────────────────────────────────
            Plain <details>: keyboard-accessible and announced correctly for
            free, open before React would have loaded, and Ctrl+F still finds a
            closed answer in Chrome. */}
        <section id="faq" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="FAQ"
              name="Answers"
              title="SEO competitor analysis FAQs"
              sub="Anything not answered here — support@freeserp.com."
            />

            <div className="mx-auto mt-12 max-w-[780px] space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="cmpa-faq cmpa-card px-6 py-1">
                  <summary className="flex items-center justify-between gap-4 py-5 text-[16px] font-medium">
                    {f.q}
                    <ChevronDown
                      className="cmpa-chevron h-[18px] w-[18px] shrink-0 text-[var(--muted)]"
                      aria-hidden
                    />
                  </summary>
                  <p className="pb-6 text-[15px] leading-[1.65] text-[var(--body)]">
                    <RichText text={f.a} />
                  </p>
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
          <div className="cmpa-on-dark cmpa-ink-panel cmpa-panel px-6 py-16 text-center sm:px-12 sm:py-20">
            <LogoMark className="mx-auto h-10 w-10" />
            <h2 className="cmpa-h2 mx-auto mt-6 max-w-[18ch]">
              Compare your page <span className="cmpa-grad-text">with the pages above it</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              One keyword, up to 10 rivals and 25 credits a run — Starter is $9/month — with every
              check laid out beside theirs so you can see the gap for yourself.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Cta placement="final_cta" label="Compare my page" />
              <a
                href={SAMPLE_REPORTS.competitor.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cmpa-btn cmpa-btn-lg cmpa-btn-ghost"
              >
                View sample report
              </a>
            </div>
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

/** The two-part section label: a coloured cap and a name. */
function SectionHead({
  label,
  name,
  title,
  sub,
}: {
  label: string;
  name: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-[66ch] text-center">
      <span className="cmpa-tag">
        <b>{label}</b>
        {name}
      </span>
      <h2 className="cmpa-h2 mt-5">{title}</h2>
      {sub && <p className="cmpa-lead mx-auto mt-4 max-w-[58ch]">{sub}</p>}
    </div>
  );
}

function Point({ children, onDark }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <li
      className={`flex gap-2.5 text-[13.5px] leading-[1.45] ${onDark ? "text-white/70" : "text-[var(--body)]"}`}
    >
      <Check className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.4} />
      {children}
    </li>
  );
}

/** The window bar above a screenshot. */
function ShotBar({ label }: { label?: string }) {
  return (
    <div className="cmpa-shot-bar">
      <span className="flex gap-1.5" aria-hidden>
        <i className="h-[7px] w-[7px] rounded-full bg-[#d1d5db]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#d1d5db]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#d1d5db]" />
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
    <div className="cmpa-shot">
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
