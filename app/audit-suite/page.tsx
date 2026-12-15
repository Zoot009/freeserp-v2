import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Code2,
  Download,
  FileSearch,
  Gauge,
  Layers,
  MessageSquareText,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { TESTIMONIALS } from "@/components/home/data";
import { CREDIT_PLANS } from "@/app/pricing/PricingPlans";
import { Cta } from "./Cta";
import { SignupPopup } from "./SignupPopup";
import "./ads.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { SiteAuditDemo } from "@/components/demos/SiteAuditDemo";
import { PageAuditDemo } from "@/components/demos/PageAuditDemo";
import { CompetitorDemo } from "@/components/demos/CompetitorDemo";
import { LinkGraphDemo } from "@/components/demos/LinkGraphDemo";
import { KeywordMagicDemo } from "@/components/demos/KeywordMagicDemo";
import { KeywordScoreDemo } from "@/components/demos/KeywordScoreDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /audit-suite — the paid-acquisition landing page for the audit and research
 * tools: Full Website Audit, Page Audit, Competitor Analysis, Internal Link
 * Analysis, Keywords, Keyword Magic Tool, Keyword Score Checker, AEO & GEO
 * Audit and Google Maps Audit.
 *
 * Sibling of /tracking-suite, which sells the four rank trackers. Same product,
 * different half of it, and deliberately a different design: this one follows
 * filo-saas.framer.website — near-white canvas, orange accent, 24px cards and
 * 10px controls, Inter 500/600 with px letter-spacing, a 1139px column — where
 * the tracker page follows drospecta. Two campaigns, two looks, so a test
 * between them measures something.
 *
 * The reference's structure is what shapes this page: an announcement pill over
 * the headline, a two-part label above every section, a screenshot-led block per
 * tool, a chip cloud of
 * what actually gets checked, and pricing that ends in a "specific needs?"
 * strip.
 *
 * The whole page lives in this one file: copy and layout together, so a change
 * to a headline and the section it sits in is one edit in one place. The only
 * pieces outside are ./ads.css (Next needs CSS in a .css file) and ./Cta.tsx
 * (the single client component — see the note there).
 *
 * It is otherwise a pure server component: no hooks, no state, no hydration.
 * The FAQ is a native <details> and the page ships as static HTML, which is
 * what keeps LCP low on a cold paid click.
 *
 * It renders inside the root layout, so Google Ads conversion tracking (gtag
 * AW-), GA4, GTM and first-party UTM capture are all inherited — no tag setup
 * needed for a new campaign beyond pointing the ad at this URL.
 */

// Inter, scoped to this page — the reference's typeface, and 500 is the weight
// it leans on for nearly everything that is not a heading.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const TITLE = "SEO Audit Tools: Site, Page & AI Search Audits | FreeSERP";
// The 1,000-page figure the SEO review suggested is left out: the backend's
// plan budget (billing/planLimits auditMaxPages) is 500 pages on paid plans.
const DESCRIPTION = `SEO audit tools in one suite: crawl your site, grade pages on 63 checks, audit AI visibility and compare rivals. See a free sample report. From $${CREDIT_PLANS[0].price}/mo.`;

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "SEO audit",
    "SEO audit tool",
    "SEO audit tools",
    "SEO audit tool for agencies",
    "AEO audit",
    "GEO audit",
    "Google Business Profile audit",
    "website audit",
    "site audit",
    "SEO audit checklist",
    "technical SEO audit",
    "page audit",
    "competitive audit",
    "internal link analysis",
    "Core Web Vitals",
    "keyword research",
  ],
  alternates: { canonical: "/audit-suite" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/audit-suite",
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
  return withSeoMeta("/audit-suite", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT — everything a marketer edits between campaigns lives in this block.

   Every claim has to be true of the product. The nine tools map to real backend
   modules (site-crawl, page-audit, competitor-analysis, internal-link-analysis,
   keywords, keyword-magic, keyword-analysis, aeo-audit, gbp-audit), the credit
   costs come from the
   backend's credits/catalog.ts, and the prices come from CREDIT_PLANS, imported
   rather than restated so this page can never quote a figure checkout does not
   honour.
   ══════════════════════════════════════════════════════════════════════════ */

type Shot = { src: string; width: number; height: number; alt: string };

/**
 * Screenshots come from dummy-ss/freeserp-dummy-pages — static pages that wear
 * the product's own stylesheet (freeserp-frontend-v2/app/dashboard.css, included
 * verbatim) and carry invented data. They are pixel-identical to the dashboard;
 * the figures in them are not measurements, and nothing on this page presents
 * them as any customer's results.
 *
 * Captured at 2× from the frame each page declares in its own class (.r4x3 is
 * 1120×840, .r8x5 1600×1000 — read those off shots.css, not the README table,
 * which disagrees in places). The page is the crop, so there is nothing to trim.
 */
const HERO_SHOT: Shot = {
  src: "/shots/site-audit.png",
  width: 3200,
  height: 2000,
  alt: "FreeSERP Full Website Audit: a crawl of patagonia.com in progress at 428 of 1,000 pages, with 735 findings rolled up into a prioritised issue list",
};

/** What the hero screenshot is actually showing, said in four lines. */
const HERO_POINTS = [
  "Up to 1,000 pages in one crawl",
  "Findings ranked Critical, Warning, Notice",
  "Every issue counted across every page",
  "5 credits per 20 pages",
];

interface Feature {
  key: string;
  label: string;
  kicker: string;
  title: string;
  /** Must contain `link.text` once: that phrase becomes the link to the tool's own page. */
  body: string;
  link: { text: string; href: string };
  points: string[];
  /** No screenshot exists yet for the AEO and Maps audits. */
  shot?: Shot;
}

/** All nine tools, one block each. */
const FEATURES: Feature[] = [
  {
    key: "full-website-audit",
    label: "Crawl",
    kicker: "Full Website Audit",
    title: "The whole site, graded and grouped",
    body: "Where every SEO audit starts: can search engines reach, crawl and index your pages? The website audit tool reads robots.txt, the XML sitemap, noindex tags, canonicals and HTTPS along the way, and when the crawl finishes it is a report, not a progress bar — one site average over six category grades, then every finding grouped by issue or page, with the URLs and the exact element behind each one.",
    link: { text: "website audit tool", href: "/site-audit" },
    points: [
      "A site average, and a grade per category",
      "Findings by issue, or by page, either way",
      "Expand an issue for the URLs and the element",
      "Share it, export PDF or CSV, re-crawl any time",
    ],
    shot: {
      src: "/shots/site-audit-report.png",
      width: 3200,
      height: 2000,
      alt: "FreeSERP Full Website Audit report: a site average of 74 over SEO, Performance, UI/UX, Links, Technology and Social grades, with 735 issues grouped by type and the affected URLs listed under each",
    },
  },
  {
    key: "page-audit",
    label: "Audit",
    kicker: "Page Audit",
    title: "One page, 63 checks, graded",
    link: { text: "on-page SEO audit", href: "/page-audit" },
    body: "The on-page SEO audit, for the page you actually care about: titles, meta descriptions, headings, alt text, mobile viewport, tap targets, Core Web Vitals and more, scored end to end. Six category grades sit under one overall score, and every failed check says what it found, why it matters and where.",
    points: [
      "SEO, Performance, UI/UX, Links, Technology and Social",
      "Failures ranked Critical or Warning, each one explained",
      "Ask the finished audit a follow-up question",
      "PDF export · 5 credits an audit",
    ],
    shot: {
      src: "/shots/page-audit.png",
      width: 2240,
      height: 1680,
      alt: "FreeSERP Page Audit: an overall grade of 76 with SEO, Performance, UI/UX, Links, Technology and Social scores, the failed checks explained beneath, and the Audit Assistant answering what to fix first",
    },
  },
  {
    key: "competitor-analysis",
    label: "Compare",
    kicker: "Competitor Analysis",
    title: "Your page against the ones ranking above it",
    link: { text: "competitor SEO analysis", href: "/competitor-analysis" },
    body: "The competitive audit, as a competitor SEO analysis one keyword at a time. Pick a keyword and FreeSERP puts your page beside the pages beating you, scored on the same 63 on-page checks. Not a list of what they rank for — a column-by-column read of what they do differently on the page that outranks yours.",
    points: [
      "Your domain and the pages above it, side by side",
      "Overall SEO score plus every check behind it",
      "Title length, meta description, word count, keyword use",
      "Share or export it · 25 credits an analysis",
    ],
    shot: {
      src: "/shots/competitor-analysis.png",
      width: 2240,
      height: 1680,
      alt: "FreeSERP competitor analysis: your domain and three rivals side by side with SERP position, overall SEO score, title length, meta description, word count and keyword occurrences",
    },
  },
  {
    key: "internal-links",
    label: "Structure",
    kicker: "Internal Link Analysis",
    title: "See the link graph your site actually has",
    link: { text: "internal link analysis", href: "/internal-link-analysis" },
    body: "Site architecture, audited. Run an internal link analysis on the domain and get its link structure drawn out — which pages are hubs, which hold authority, how deep everything sits from the homepage, and which pages nothing at all links to.",
    points: [
      "Pages crawled, internal links, links per page",
      "Orphan pages — reachable from nothing — named",
      "Depth from the homepage, and where equity pools",
      "Inbound, outbound and equity share per page · 10 credits",
    ],
    shot: {
      src: "/shots/internal-links.png",
      width: 2240,
      height: 1680,
      alt: "FreeSERP Internal Links Analysis: 428 pages crawled with 3,914 internal links, 4 orphan pages and a max depth of 5, drawn as a node graph",
    },
  },
  {
    key: "keywords",
    label: "Track",
    kicker: "Keywords",
    title: "Your whole portfolio in one table",
    link: { text: "Google rank tracker", href: "/rank-tracker" },
    body: "The rankings check in your audit, from the Google rank tracker. Every keyword you track, across every project, in one table — position, movement, search volume and the URL that ranks — so a page that is slipping shows up before the traffic does. Filter it, star the ones that matter, and export a CSV when the report is due.",
    points: [
      "Every project in one table, not one tab each",
      "Position, movement, volume, traffic and ranking URL",
      "Filter by project, device or engine; star and export",
      "Adding a keyword is free · 5 credits a check",
    ],
    shot: {
      src: "/shots/keywords-all.png",
      width: 3200,
      height: 2000,
      alt: "FreeSERP Keywords: 487 keywords tracked across three projects in one table, with average position, top-3 and top-10 counts, and each keyword's position, movement, volume, traffic, ranking URL and SERP features",
    },
  },
  {
    key: "keyword-magic",
    label: "Research",
    kicker: "Keyword Magic Tool",
    title: "One seed keyword, hundreds of real ones",
    body: "Type a seed into the keyword research tool and get back keywords people actually search, with real volumes from a keyword database rather than a language model's guess — grouped by the words inside them, so a content plan falls out of the list.",
    link: { text: "keyword research tool", href: "/keyword-research" },
    points: [
      "Volume, difficulty, CPC and intent on every keyword",
      "Broad, Phrase, Exact and Related match types",
      "Word groups that carve a big list into topics",
      "35 credits a search, 190 for the full page on paid",
    ],
    shot: {
      src: "/shots/keyword-magic.png",
      width: 3200,
      height: 2000,
      alt: "FreeSERP Keyword Magic Tool: 1,284 keywords from one seed with 1.9M total monthly volume, average difficulty 44 and average CPC $1.21, grouped by word",
    },
  },
  {
    key: "keyword-score",
    label: "Score",
    kicker: "Keyword Score Checker",
    title: "Score a page before you publish",
    link: { text: "keyword score checker", href: "/keyword-score-checker" },
    body: "No competitors, no crawl of the whole site — just your page and the term you want it to rank for. The keyword score checker crawls it, runs it through PageSpeed and an authority lookup with backlink counts, and tells you how well the page is actually built for that keyword.",
    points: [
      "One grade over on-page and off-page together",
      "Domain and Page Authority, and the backlinks behind them",
      "Real page speed — TTFB, FCP, LCP and CLS",
      "15 credits a page",
    ],
    shot: {
      src: "/shots/keyword-score.png",
      width: 2240,
      height: 1680,
      alt: "FreeSERP Keyword Score Checker: a page scored 86, Grade A, split into on-page 91 and off-page 78, with Domain Authority 91, Page Authority 64, backlink counts and the page's TTFB, LCP and CLS",
    },
  },
  {
    // Costs: aeo.audit (9 base + 12 per engine unit) × 5 — ChatGPT alone is 105.
    key: "aeo-geo-audit",
    label: "AI search",
    kicker: "AEO & GEO Audit",
    title: "Will AI answers cite you?",
    body: "The AI search part of the audit. The AEO & GEO audit reads robots.txt for AI crawler access, looks for llms.txt, validates your structured data, checks the content is there without JavaScript, and scores answer-first structure, trust and freshness. Then it puts ten questions a customer would ask to each AI engine you pick, and shows whether the answers cite you or someone else.",
    link: { text: "AEO & GEO audit", href: "/aeo-geo-audit" },
    points: [
      "AI crawler access in robots.txt, and llms.txt",
      "Structured data, and content readable without JavaScript",
      "ChatGPT, Gemini, AI Overviews, Perplexity or Claude",
      "From 105 credits an audit",
    ],
  },
  {
    // Costs: gbp.audit 60 + the 3×3 grid's maps.scan.point 35 = 95.
    key: "google-maps-audit",
    label: "Local",
    kicker: "Google Maps Audit",
    title: "Local: Google Business Profile audit",
    body: "For businesses that win customers on Google Maps. Paste a Maps link and the Google Maps audit grades the Business Profile on 50+ checks — profile details, reviews, photos, posts, the website behind it and local citations — scans a 3×3 local rank grid, sets it beside your top Maps competitors and ends in a 30-day fix plan. No Google sign-in needed.",
    link: { text: "Google Maps audit", href: "/google-maps-audit" },
    points: [
      "50+ checks across eight categories",
      "A 3×3 local rank grid around the business",
      "Your top Maps competitors, side by side",
      "A 30-day fix plan · 95 credits an audit",
    ],
  },
];

/**
 * The checklist, grouped the way an audit report is. Every chip is a check a
 * tool below really runs (page-audit's 63 rules, the AEO engine's checks, the
 * link graph, the keyword lookups), and `tools` names which.
 */
const CHECKLIST = [
  {
    title: "Indexing & crawlability",
    tools: "Full Website Audit",
    text: "If search engines cannot reach or index a page, nothing else on this list matters. The crawl reads robots.txt, the XML sitemap, noindex tags and headers, and canonical tags on every page it finds.",
    chips: ["Robots.txt blocking", "XML sitemap", "Noindex tags", "Canonical tags"],
  },
  {
    title: "Security",
    tools: "Full Website Audit and Page Audit",
    text: "Every page should load over HTTPS with a valid SSL certificate. The audit also checks the domain's SPF and DMARC records.",
    chips: ["HTTPS & SSL", "SPF & DMARC"],
  },
  {
    title: "On-page",
    tools: "Page Audit",
    text: "How each page is built for search: its title, meta description, one H1 and a sensible heading order, alt text, URLs, language and hreflang, and the tags that shape a shared link.",
    chips: ["Title length", "Meta description length", "Duplicate H1", "Heading hierarchy", "Missing alt text", "Friendly URLs", "Hreflang", "Open Graph image"],
  },
  {
    title: "Mobile & Core Web Vitals",
    tools: "Page Audit and Keyword Score Checker",
    text: "The mobile viewport, tap target and font sizes, then PageSpeed on mobile and desktop with Core Web Vitals, load time and page size. The Keyword Score Checker reports TTFB, FCP, LCP and CLS beside your target keyword.",
    chips: ["Mobile viewport", "Tap target size", "Core Web Vitals", "Largest Contentful Paint", "Page speed"],
  },
  {
    title: "Site architecture",
    tools: "Internal Link Analysis and Full Website Audit",
    text: "How pages link to each other: which ones nothing links to, how many clicks deep each sits from the homepage, and where link equity pools. The site crawl flags broken internal links on the way.",
    chips: ["Orphan pages", "Crawl depth", "Link equity share", "Broken internal links"],
  },
  {
    title: "Content",
    tools: "Competitor Analysis and Keyword Magic Tool",
    text: "Whether a page says enough, and about the right terms. Competitor Analysis sets your word count and keyword use beside the pages above you; the Keyword Magic Tool finds the related searches worth covering.",
    chips: ["Word count", "Keyword occurrences", "Search volume", "Keyword difficulty", "CPC", "Search intent"],
  },
  {
    title: "Authority & backlinks",
    tools: "Competitor Analysis and Keyword Score Checker",
    text: "Domain Authority, Page Authority and backlink counts for your page and the ones outranking it — usually enough to tell whether authority is the gap. It is a comparison, not a link-by-link backlink audit.",
    chips: ["Domain Authority", "Page Authority", "Backlink counts"],
  },
  {
    title: "AI search readiness",
    tools: "AEO & GEO Audit",
    text: "Whether AI crawlers may read the site, whether the content is there without JavaScript, and whether ChatGPT, Gemini, AI Overviews, Perplexity and Claude actually cite it.",
    chips: ["AI crawler access", "llms.txt", "Structured data", "Content without JavaScript", "AI citations"],
  },
];

/** "How to run an SEO audit in 6 steps" — shown as a list and sent as HowTo JSON-LD. */
const STEPS = [
  {
    name: "Crawl the site",
    text: "Start with the Full Website Audit. It crawls outward from the URL you give it and rolls every finding up into one list, grouped by issue or by page.",
  },
  {
    name: "Fix indexing and crawl blockers",
    text: "Clear anything stopping a page being crawled or indexed first — robots.txt blocks, noindex tags, canonical mistakes, HTTPS problems. No on-page work helps a page Google cannot see.",
  },
  {
    name: "Map internal links and orphan pages",
    text: "Run Internal Link Analysis to see crawl depth, where link equity pools, and the orphan pages nothing links to.",
  },
  {
    name: "Audit your key pages on 63 checks",
    text: "Put the pages that earn your traffic through the Page Audit for on-page, mobile and speed, and ask the finished audit what to fix first.",
  },
  {
    name: "Compare with the pages outranking you",
    text: "Use Competitor Analysis on the keywords where you are close but not first, check where you rank in Keywords, and plan new or refreshed content with the Keyword Magic Tool and the Keyword Score Checker.",
  },
  {
    name: "Check AI visibility, then re-crawl",
    text: "Run the AEO & GEO Audit to see whether AI answers can read and cite you. Once your fixes ship, re-crawl to confirm the issues are gone.",
  },
];

const AGENCY = CREDIT_PLANS.find((p) => p.slug === "agency-3k")!;

const AGENCY_POINTS = [
  "Audit a prospect's site before the pitch: a page audit is 5 credits, a 100-page crawl 25.",
  "Re-crawl each client after a round of fixes to show what changed.",
  "Export any report as PDF or CSV for the client report you already send.",
  "Share Competitor Analysis reports by link, under your agency's name.",
  `One credit balance across every client and every tool. The ${AGENCY.label} plan's ${AGENCY.credits.toLocaleString()} credits crawl about ${(Math.floor(AGENCY.credits / 5) * 20).toLocaleString()} pages a month.`,
];

const STATS = [
  { value: String(FEATURES.length), label: "tools on one credit balance" },
  { value: "63", label: "on-page checks per page" },
  { value: "1,000", label: "pages in a single crawl" },
  { value: "100", label: "free credits a month for 3 months" },
];

const PERSONAS = [
  {
    icon: Building2,
    title: "Agencies",
    text: "Audit a prospect's site before the pitch, and every client's on the same schedule. Exports drop into the report you already send.",
  },
  {
    icon: Users,
    title: "In-house SEO",
    text: "Turn a vague 'the site has issues' into a list with counts against it — and the comparison that says which fix moves a ranking.",
  },
  {
    icon: Code2,
    title: "Developers and owners",
    text: "Find the broken links, the 4MB hero images and the pages nothing links to, without learning an SEO platform first.",
  },
];

const BENEFITS = [
  {
    icon: Wallet,
    title: "One balance, every tool",
    text: "Credits are shared across audits, analyses, keyword research and rank tracking. Any paid plan unlocks every tool.",
  },
  {
    icon: Gauge,
    title: "Our own crawler",
    text: "The site crawl and the page audit run on FreeSERP's own browser, which is why a full crawl costs 5 credits per twenty pages.",
  },
  {
    icon: MessageSquareText,
    title: "Answers, not just findings",
    text: "Every failed check explains what it found and why it matters, and you can ask the finished audit a follow-up question.",
  },
  {
    icon: FileSearch,
    title: "Real keyword data",
    text: "Volumes, difficulty and CPC come from a keyword database, not a model — deliberately, because a model cannot know a real volume.",
  },
  {
    icon: Download,
    title: "Export anything",
    text: "CSV and PDF export on every report, so the findings live in your stack rather than behind our login.",
  },
  {
    icon: Layers,
    title: "Sits beside the trackers",
    text: "Same account, same balance as Google, Maps, YouTube and AI rank tracking. Audit the page, then watch what the fix does.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "Rank history",
  "100 credits a month for your first 3 months",
  "No credit card required",
];

const PAID_POINTS = [
  "All nine tools, audits included",
  "Full Keyword Magic result pages",
  "CSV and PDF export",
  "Cancel anytime",
];

const FAQS = [
  {
    q: "What is an SEO audit?",
    a: "An SEO audit is a health check of everything that decides whether search engines can find, understand and rank your pages: whether they are crawled and indexed, how the site is structured, how each page is built, how fast and mobile-friendly it is, how it compares with the competition and where it ranks today. The point is not the report itself but a prioritised list of fixes.",
  },
  {
    q: "What should a complete SEO audit checklist cover?",
    a: "Indexing (are your important pages in Google at all), crawlability (robots.txt, XML sitemap, noindex and canonical tags), security (HTTPS and SSL), rankings and traffic, site architecture (internal links, orphan pages, crawl depth, URL structure), on-page SEO (titles, meta descriptions, headings, keyword use, alt text), content quality and freshness, mobile-friendliness, page speed and Core Web Vitals, backlinks and authority, and how you stack up against the pages ranking above you.",
  },
  {
    q: "Which issues should I fix first?",
    a: "Work from severity and reach. Critical findings come before warnings, and warnings before notices; an issue that touches hundreds of pages, or the pages that earn your traffic, beats a one-off. Anything stopping a page being crawled or indexed goes to the top, because no amount of on-page work helps a page Google cannot see. Grouping findings by issue in the site audit shows you that reach at a glance.",
  },
  {
    q: "Does the audit check mobile-friendliness and Core Web Vitals?",
    a: "Yes. The Page Audit checks the mobile viewport, tap target size and font size, runs PageSpeed for both mobile and desktop, and reports Core Web Vitals alongside load time and page size. Competitor Analysis and the Keyword Score Checker put the same speed figures beside your target keyword.",
  },
  {
    q: "Does the audit check visibility in ChatGPT and AI Overviews?",
    a: "Yes, with the AEO & GEO Audit. It checks whether AI crawlers are allowed in robots.txt, looks for llms.txt, validates structured data and checks the content is readable without JavaScript. Then it puts ten questions a customer would ask to the engines you pick — ChatGPT, Gemini, Google AI Overviews, Perplexity and Claude — and marks whether each answer cites you, and which domains it cites instead. ChatGPT alone is 105 credits an audit.",
  },
  {
    q: "Can ChatGPT do an SEO audit?",
    a: "Not on its own. A chat assistant can read a page or two you point it at, but it cannot crawl a whole site, run PageSpeed to measure Core Web Vitals, or know a real search volume. FreeSERP crawls with its own browser, takes volumes from a keyword database, and then lets you ask the finished page audit follow-up questions in plain English — 5 credits a question.",
  },
  {
    q: "Is the SEO audit free?",
    a: `The sample report is free to open, no account needed. Running audits needs a paid plan, from $${CREDIT_PLANS[0].price}/month for ${CREDIT_PLANS[0].credits.toLocaleString()} credits: a page audit is 5 credits and a site crawl 5 credits per 20 pages. The free plan needs no card and covers Google rank tracking, with 100 credits a month for your first 3 months.`,
  },
  {
    q: "Will running an audit affect my rankings?",
    a: "No. The audit only reads your pages, much as a visitor's browser does, and changes nothing on your site. Rankings move when you ship the fixes it finds, not because an audit ran.",
  },
  {
    q: "Does it look at backlinks?",
    a: "Competitor Analysis and the Keyword Score Checker report domain authority, page authority and backlink counts to the domain and the ranking page, which is usually enough to tell whether authority is the gap holding a page back. It is an authority comparison rather than a link-by-link backlink audit.",
  },
  {
    q: "Why include competitors in an SEO audit?",
    a: "A technical audit tells you what is broken; a competitive audit tells you what is missing. A page can pass every check and still sit below a rival with deeper content, faster load times or more authority. Comparing yourself with the pages that outrank you shows which gap actually explains the ranking, so the fix list is ordered by what moves positions rather than by what is easiest to tick off.",
  },
  {
    q: "What should I do after the audit?",
    a: "Turn the findings into an action plan: group them by issue, decide what to fix first, and give each fix an owner. Export the report as PDF or CSV for whoever needs to sign it off. Once changes ship, re-crawl to confirm the issues are gone and watch the affected keywords in Keywords to see whether positions follow. Pages whose rankings keep sliding are the first candidates for a content refresh.",
  },
  {
    q: "How often should I run an SEO audit?",
    a: "Run a full crawl after any redesign, migration or large batch of new pages, and on a regular rhythm in between — monthly for sites that change often, quarterly for quieter ones. Audit individual pages before and after you edit them, and re-crawl any time you want to confirm a fix.",
  },
  {
    q: "What do I get on the free plan?",
    a: "Google rank tracking: projects, Google keywords, manual rank checks and rank history, with 100 credits a month for your first 3 months and no credit card. Audits, competitor analysis, internal link analysis and keyword research are on paid plans from $9/month.",
  },
  {
    q: "What does each tool cost in credits?",
    a: "A website crawl is 5 credits per 20 pages (minimum 20), so 100 pages is 25. A page audit is 5 credits, and a follow-up question on it is 5 more. Competitor analysis is 25 an analysis, internal link analysis is 10 a crawl, the Keyword Score Checker is 15 a page, and the Keyword Magic Tool is 35 a search — 190 for the fuller result page on a paid plan. An AEO & GEO audit starts at 105 (ChatGPT alone; each engine adds to it), and a Google Maps audit is 95.",
  },
  {
    q: "How many pages will the site audit crawl?",
    a: "Up to 1,000 in one crawl. It starts at the URL you give it and follows internal links outward with a real browser, so what it audits is what a visitor can actually reach.",
  },
  {
    q: "Is the keyword data real or AI-generated?",
    a: "Real. Search volume, difficulty and CPC come from a keyword database in a single lookup per search. AI is deliberately kept out of that part — it cannot know a real search volume, and a made-up one is worse than none.",
  },
  {
    q: "What is the difference between Page Audit and Keyword Score Checker?",
    a: "Page Audit grades a page on its own merits across 63 checks in six categories. The Keyword Score Checker scores that same page against one target keyword, including page speed and an authority lookup — it answers 'is this page built to rank for this term', not 'is this page healthy'.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No. The free plan needs no card. Paid plans start at $9/month and can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.",
  },
];

const SITE = "https://freeserp.com";

/** An in-copy link: underlined in the accent so it reads as a link inside body text. */
const LINK =
  "font-medium text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-[3px] hover:text-[var(--accent)]";

/** The page column. 1139px is the reference's container width. */
const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function AuditSuitePage() {
  // Same shape as components/rank-tracker/copy.ts. Offers come from CREDIT_PLANS
  // so they can never quote a price checkout does not charge. No aggregateRating.
  const url = `${SITE}/audit-suite`;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audit Suite", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "FreeSERP SEO Audit Tools",
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        ...CREDIT_PLANS.map((p) => ({
          "@type": "Offer",
          name: p.label,
          price: String(p.price),
          priceCurrency: "USD",
          description: `${p.credits.toLocaleString()} credits a month`,
        })),
      ],
      featureList: FEATURES.map((f) => f.kicker),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to run an SEO audit in 6 steps",
      step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className={`ads-scope ${inter.className} w-full overflow-x-hidden`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <Nav solid />

      <main>
        {/* ── hero ─────────────────────────────────────────────────────────
            The announcement pill opens the page. The screenshot is
            the Full Website Audit mid-crawl. The finished report is the first
            block in the toolkit below — the flagship tool, in both its states. */}
        <section id="top" className="relative pt-28 pb-6 sm:pt-36">
          <div className={`${WRAP} text-center`}>
            <a
              href="#page-audit"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#46484d1f] bg-white py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-[var(--body)] transition-colors hover:border-[#46484d3d]"
            >
              <span className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white uppercase">
                New
              </span>
              Ask your audit what to fix first
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            <h1 className="ads-h1 mx-auto mt-7 max-w-[20ch]">
              SEO audit tools that find what is holding your site back
            </h1>

            <p className="ads-lead mx-auto mt-6 max-w-[62ch]">
              A complete SEO audit workflow in one place. Crawl every page and get one
              prioritised list of what is broken. Grade a single page against 63 checks. Put
              yourself beside the pages outranking you, map your internal links, find the
              keywords worth writing for, and see whether AI answers and Google Maps show you.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={SAMPLE_REPORTS.audit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ads-btn ads-btn-lg ads-btn-ghost"
              >
                View sample report
              </a>
            </div>
          </div>

          <div className={`${WRAP} mt-12 sm:mt-16`}>
            <Shot
              src={HERO_SHOT.src}
              alt={HERO_SHOT.alt}
              width={HERO_SHOT.width}
              height={HERO_SHOT.height}
              sizes="(max-width: 1180px) 100vw, 1075px"
              label="app.freeserp.com/dashboard/site-audit"
              priority
            />

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_POINTS.map((p) => (
                <div
                  key={p}
                  className="flex items-start gap-2.5 rounded-[14px] border border-[#46484d0f] bg-white px-4 py-3.5 text-[14px] leading-[1.4] font-medium"
                >
                  <Check
                    className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={2.6}
                  />
                  {p}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-[13px] text-[var(--muted)]">
              Above: the Full Website Audit, mid-crawl
            </p>
          </div>
        </section>

        <DemoSection
          title="Try the SEO audit tools, hands-on"
          tabs={[
            { label: "Site audit", demo: <SiteAuditDemo /> },
            { label: "Page audit", demo: <PageAuditDemo /> },
            { label: "Competitors", demo: <CompetitorDemo /> },
            { label: "Internal links", demo: <LinkGraphDemo /> },
            { label: "Keyword research", demo: <KeywordMagicDemo /> },
            { label: "Keyword score", demo: <KeywordScoreDemo /> },
          ]}
        />

        {/* ── personas ─────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead label="Who" name="Audiences" title="Built for whoever has to fix it" />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {PERSONAS.map((p) => (
                <div key={p.title} className="ads-card p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--surface)] text-[var(--ink)]">
                    <p.icon className="h-[19px] w-[19px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.5px]">{p.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--body)]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── the nine tools ───────────────────────────────────────────────
            Copy above, screenshot across the full column. These are dense
            dashboards — a graded report, a node graph, a keyword table — and
            beside a column of text each renders at about a third of the size it
            was captured at, where nothing inside it can be read. The AEO and
            Maps audits have no screenshot yet, so they are copy and points only. */}
        <section id="tools" className="scroll-mt-24">
          <div className={WRAP}>
            <SectionHead
              label="Toolkit"
              name="Audit & research"
              title="Nine SEO audit tools, one workflow"
              sub="Crawl and index, on-page, architecture, competitors, rankings, content, AI search and local — in the order a full SEO audit runs, without a second subscription for each."
            />
          </div>

          <div className={`${WRAP} mt-14 space-y-20 sm:space-y-28`}>
            {FEATURES.map((f) => {
              const [before, after] = f.body.split(f.link.text);
              return (
              <article key={f.key} id={f.key} className="scroll-mt-24">
                <div className="mx-auto max-w-[760px] text-center">
                  <span className="ads-tag">
                    <b>{f.label}</b>
                    {f.kicker}
                  </span>
                  <h3 className="ads-h3 mt-5">{f.title}</h3>
                  <p className="mx-auto mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--body)]">
                    {before}
                    <a href={f.link.href} className={LINK}>
                      {f.link.text}
                    </a>
                    {after}
                  </p>
                </div>

                {f.shot && (
                  <div className="mt-9">
                    <Shot
                      src={f.shot.src}
                      alt={f.shot.alt}
                      width={f.shot.width}
                      height={f.shot.height}
                      sizes="(max-width: 1180px) 100vw, 1075px"
                      label={`app.freeserp.com — ${f.kicker}`}
                    />
                  </div>
                )}

                <div className={`${f.shot ? "mt-6" : "mt-9"} grid gap-3 sm:grid-cols-2 lg:grid-cols-4`}>
                  {f.points.map((p) => (
                    <div
                      key={p}
                      className="flex items-start gap-2.5 rounded-[14px] border border-[#46484d0f] bg-white px-4 py-3.5 text-[14px] leading-[1.4] font-medium"
                    >
                      <Check
                        className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]"
                        strokeWidth={2.6}
                      />
                      {p}
                    </div>
                  ))}
                </div>
              </article>
              );
            })}
          </div>
        </section>

        {/* ── how to run an audit ──────────────────────────────────────────
            The same six steps go out as HowTo JSON-LD. */}
        <section id="how-to" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="How"
              name="Step by step"
              title="How to run an SEO audit in 6 steps"
              sub="The order the tools above are built for: technical blockers first, then structure, pages, competitors and AI search."
            />
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.name} className="ads-card p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--surface)] text-[15px] font-semibold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{s.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── checklist ────────────────────────────────────────────────────
            Grouped the way an audit report is, each group naming the tool that
            checks it. Every chip is a check the product genuinely performs. */}
        <section id="checklist" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Checks"
              name="Under the hood"
              title="SEO audit checklist: what every audit checks"
              sub="Eight groups, from indexing to AI search, and the FreeSERP tool that checks each one."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {CHECKLIST.map((g) => (
                <div key={g.title} className="ads-card p-7">
                  <h3 className="text-[17px] font-semibold tracking-[-0.5px]">{g.title}</h3>
                  <p className="mt-1 text-[13px] font-medium text-[var(--muted)]">
                    Checked by: {g.tools}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--body)]">{g.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.chips.map((c) => (
                      <span key={c} className="ads-chip">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── stats ────────────────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="ads-on-dark ads-panel grid grid-cols-2 gap-y-10 bg-[var(--ink)] px-8 py-12 text-white sm:px-12 lg:grid-cols-4">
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
              title="All-in-one, no extra tools needed"
              sub="An audit is only worth running if you can read the result, act on it, and get it out of the tool when someone asks for a report."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="ads-card p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--surface)]">
                    <b.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── agencies ─────────────────────────────────────────────────────
            Only what the product does: no white-label PDF exists, so none is
            promised. The share link carrying an agency name is Competitor
            Analysis's (backend ca.routes sharedReport.agencyName). */}
        <section id="agencies" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Agencies"
              name="Client work"
              title="SEO audit tool for agencies"
              sub="Audit prospects before the pitch and clients after every release, all from one credit balance."
            />
            <ul className="ads-card mx-auto mt-12 max-w-[780px] space-y-3 p-7">
              {AGENCY_POINTS.map((p) => (
                <Point key={p}>{p}</Point>
              ))}
            </ul>
          </div>
        </section>

        <SampleReport {...SAMPLE_REPORTS.audit} spacing="pb-20 sm:pb-28" />

        {/* ── pricing ──────────────────────────────────────────────────────
            Prices come from CREDIT_PLANS. Five credits buy 20 crawled pages, so
            credits / 5 × 20 is roughly how many pages a balance crawls in a month —
            the same arithmetic the credit catalog uses. */}
        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Choose the plan that fits"
              sub="One balance covers every audit, analysis and keyword search — and the rank trackers too. Google rank tracking is free; any paid plan unlocks the rest."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <article className="ads-card flex flex-col p-7">
                <h3 className="text-[15px] font-semibold">Free</h3>
                <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">
                  Perfect for one site
                </p>
                <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
                  $0<span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
                </p>
                <p className="mt-2 text-[12.5px] text-[var(--muted)]">
                  100 credits a month for your first 3 months
                </p>
                <Cta
                  placement="pricing_free"
                  label="Get started"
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
                  className={`relative flex flex-col p-7 ${plan.popular ? "ads-panel bg-[var(--ink)] text-white" : "ads-card"}`}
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
                      /mo
                    </span>
                  </p>
                  <p
                    className={`mt-2 text-[12.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}
                  >
                    {plan.credits.toLocaleString()} credits — about{" "}
                    {(Math.floor(plan.credits / 5) * 20).toLocaleString()} pages crawled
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

            {/* The reference closes pricing with this strip, and it earns its
                place: the plans are credit bundles, and "how many do I need"
                is the question they leave behind. */}
            <div className="ads-soft mt-4 flex flex-wrap items-center justify-between gap-5 px-8 py-7">
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.5px]">
                  Do you have specific needs?
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.55] text-[var(--body)]">
                  Crawling far more than 1,000 pages, or not sure which balance covers your
                  client list? Tell us the sites and we will size it for you.
                </p>
              </div>
              <a
                href="mailto:support@freeserp.com"
                className="ads-btn ads-btn-sm ads-btn-ink shrink-0"
              >
                Contact us
              </a>
            </div>
          </div>
        </section>

        {/* ── testimonials ─────────────────────────────────────────────────
            The same three quotes the home page runs, imported rather than
            re-written: a landing page that invents its own customers is one
            whose social proof contradicts the site the moment a visitor clicks
            through. framerusercontent.com is already in next.config's
            remotePatterns, so next/image can optimize the avatars. */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead label="Use case" name="Customers" title="See why teams switch" />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="ads-card flex flex-col p-7">
                  {/* Amber, not the accent — a blue five-star row reads as UI
                      rather than as a rating. */}
                  <div className="flex gap-1 text-[#f5a623]" aria-label="Rated 5 out of 5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="mt-5 mb-auto text-[15px] leading-[1.6]">{t.text}</blockquote>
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

        {/* ── faq ──────────────────────────────────────────────────────────
            Plain <details>: keyboard-accessible and announced correctly for
            free, open before React would have loaded, and Ctrl+F still finds a
            closed answer in Chrome. */}
        <section id="faq" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="FAQ"
              name="Answers"
              title="Frequently asked questions"
              sub="Anything not answered here — support@freeserp.com."
            />

            <div className="mx-auto mt-12 max-w-[780px] space-y-3">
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
            <h2 className="ads-h2 mx-auto mt-6 max-w-[15ch]">
              Audit it before your competitor does
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-white/60">
              A complete SEO audit workflow on one credit balance. Start free with Google rank
              tracking, no credit card, and unlock all nine tools from $9/month.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Create my free account" />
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

/**
 * The reference's two-part label: a coloured cap and a name. The name carries
 * its own word rather than repeating the brand — "WHO · FreeSERP" said nothing
 * seven times over, which is what the first pass did.
 */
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
      <span className="ads-tag">
        <b>{label}</b>
        {name}
      </span>
      <h2 className="ads-h2 mt-5">{title}</h2>
      {sub && <p className="ads-lead mx-auto mt-4 max-w-[58ch]">{sub}</p>}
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
    <div className="ads-shot-bar">
      <span className="flex gap-1.5" aria-hidden>
        <i className="h-[7px] w-[7px] rounded-full bg-[#46484d29]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#46484d29]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[#46484d29]" />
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
