import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import Link from "next/link";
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
  Users,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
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

// Pre-launch copy from the page-optimisation handoff. When a free one-page check
// ships, switch to "Free SEO Audit Tool for One Page | AI & Maps | FreeSERP".
const TITLE = "SEO Audit Tool for Sites, Pages, AI & Maps | FreeSERP";
const DESCRIPTION =
  "Compare pages with top results, map internal links and check AI citations and Google Maps visibility. Explore nine SEO tools and a sample audit report.";
const STARTER = CREDIT_PLANS[0];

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
  alt: "Example site crawl in a demo workspace with invented data: a Full Website Audit in progress, with affected URLs grouped by issue and severity",
};

/** What the hero screenshot is actually showing, said in four lines. */
const HERO_POINTS = [
  "Up to 1,000 pages per crawl, depending on plan",
  "Findings ranked Critical, Warning, Notice",
  "Every issue counted across every page",
  "5 credits per 20 pages, with a 20-page minimum",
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
    body: "Where every SEO audit starts: can search engines reach, crawl and index your pages? The technical SEO audit tool reads robots.txt, the XML sitemap, noindex tags, canonicals and HTTPS along the way, and when the crawl finishes it is a report, not a progress bar — one site average with a grade per category, then every finding grouped by issue or page, with the URLs and the exact element behind each one.",
    link: { text: "technical SEO audit tool", href: "/site-audit" },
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
    title: "One page, 63 Page Audit rules, graded",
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
    body: "The competitive audit, as a competitor SEO analysis one keyword at a time. Pick a keyword and FreeSERP puts your page beside up to ten competing results, every page scored on the same checks in the same columns. Not a list of what they rank for — a column-by-column read of what each page does differently.",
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
    // Costs: aeo.audit (9 base + 12 per engine unit) × 5 — ChatGPT alone is 105.
    key: "aeo-geo-audit",
    label: "AI search",
    kicker: "AEO & GEO Audit",
    title: "AI SEO audit tool for answers and citations",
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
    title: "Google Maps and Business Profile audit",
    body: "For businesses that win customers on Google Maps. Paste a Maps link and the Google Maps audit grades the Business Profile on 50+ checks — profile details, reviews, photos, posts, the website behind it and local citations — scans a 3×3 local rank grid, sets it beside your top Maps competitors and ends in a 30-day fix plan. No Google sign-in needed.",
    link: { text: "Google Maps audit", href: "/google-maps-audit" },
    points: [
      "50+ checks across eight categories",
      "A 3×3 local rank grid around the business",
      "Your top Maps competitors, side by side",
      "A 30-day fix plan · 95 credits an audit",
    ],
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
];

/**
 * The checklist, grouped the way an audit report is. Every chip is a check a
 * tool below really runs (page-audit's 63 rules, the AEO engine's checks, the
 * link graph, the keyword lookups), and `tools` names which.
 */
const CHECKLIST: {
  title: string;
  tools: { name: string; href: string }[];
  text: string;
  next: string;
  chips: string[];
}[] = [
  {
    title: "Indexing & crawlability",
    tools: [{ name: "Full Website Audit", href: "/site-audit" }],
    text: "If search engines cannot reach or index a page, nothing else on this list matters. The crawl reads robots.txt, the XML sitemap, noindex tags and headers, and canonical tags on every page it finds.",
    next: "Fix unintended blocks first, then confirm actual index status in Search Console.",
    chips: ["Robots.txt blocking", "XML sitemap", "Noindex tags", "Canonical tags"],
  },
  {
    title: "Security",
    tools: [
      { name: "Full Website Audit", href: "/site-audit" },
      { name: "Page Audit", href: "/page-audit" },
    ],
    text: "Every page should load over HTTPS with a valid SSL certificate. The audit also checks the domain's SPF and DMARC records.",
    next: "Renew or fix the certificate and redirect HTTP to HTTPS, then recrawl the affected URLs.",
    chips: ["HTTPS & SSL", "SPF & DMARC"],
  },
  {
    title: "On-page",
    tools: [{ name: "Page Audit", href: "/page-audit" }],
    text: "How each page is built for search: its title, meta description, one H1 and a sensible heading order, alt text, URLs, language and hreflang, and the tags that shape a shared link.",
    next: "Fix the template first when the same issue repeats across many pages.",
    chips: ["Title length", "Meta description length", "Duplicate H1", "Heading hierarchy", "Missing alt text", "Friendly URLs", "Hreflang", "Open Graph image"],
  },
  {
    title: "Mobile & Core Web Vitals",
    tools: [
      { name: "Page Audit", href: "/page-audit" },
      { name: "Keyword Score Checker", href: "/keyword-score-checker" },
    ],
    text: "The mobile viewport, tap target and font sizes, then PageSpeed on mobile and desktop with Core Web Vitals, load time and page size. The Keyword Score Checker reports TTFB, FCP, LCP and CLS beside your target keyword. These are lab diagnostics, not field data.",
    next: "Start with the slowest important pages; mark any metric that couldn't be measured as unavailable.",
    chips: ["Mobile viewport", "Tap target size", "Core Web Vitals", "Largest Contentful Paint", "Page speed"],
  },
  {
    title: "Site architecture",
    tools: [
      { name: "Internal Link Analysis", href: "/internal-link-analysis" },
      { name: "Full Website Audit", href: "/site-audit" },
    ],
    text: "How pages link to each other: which ones nothing links to, how many clicks deep each sits from the homepage, and where link equity pools. The site crawl flags broken internal links on the way.",
    next: "Link orphan and deep pages from relevant hubs, and fix broken links.",
    chips: ["Orphan pages", "Crawl depth", "Link equity share", "Broken internal links"],
  },
  {
    title: "Content",
    tools: [
      { name: "Competitor Analysis", href: "/competitor-analysis" },
      { name: "Keyword Magic Tool", href: "/keyword-research" },
    ],
    text: "Whether a page says enough, and about the right terms. Competitor Analysis sets your word count and keyword use beside the competing pages; the Keyword Magic Tool finds the related searches worth covering.",
    next: "Check search intent, original evidence, accuracy and freshness before adding more words.",
    chips: ["Word count", "Keyword occurrences", "Search volume", "Keyword difficulty", "CPC", "Search intent"],
  },
  {
    title: "Authority & backlinks",
    tools: [
      { name: "Competitor Analysis", href: "/competitor-analysis" },
      { name: "Keyword Score Checker", href: "/keyword-score-checker" },
    ],
    text: "Domain Authority, Page Authority and backlink counts for your page and the ones outranking it — usually enough to tell whether authority is the gap. It is a comparison, not a link-by-link backlink audit.",
    next: "Use a dedicated backlink tool when you need new and lost links.",
    chips: ["Domain Authority", "Page Authority", "Backlink counts"],
  },
  {
    title: "AI search readiness",
    tools: [{ name: "AEO & GEO Audit", href: "/aeo-geo-audit" }],
    text: "Whether AI crawlers may read the site, whether the content is there without JavaScript, and whether ChatGPT, Gemini, AI Overviews, Perplexity and Claude actually cite it.",
    next: "Allow the crawlers you want, fix rendering, then rerun the same questions.",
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
    name: "Inspect your priority pages",
    text: "Put the pages that earn your traffic through the Page Audit's 63 rules for on-page, mobile and speed, and ask the finished audit what to fix first.",
  },
  {
    name: "Compare rivals",
    text: "Use Competitor Analysis on the keywords where you are close but not first, check where you rank in Keywords, and plan new or refreshed content with the Keyword Magic Tool and the Keyword Score Checker.",
  },
  {
    name: "Check AI visibility, then re-crawl",
    text: "Run the AEO & GEO Audit to see whether AI answers can read and cite you. Once your fixes ship, re-crawl to confirm the issues are gone.",
  },
];

const AGENCY = CREDIT_PLANS.find((p) => p.slug === "agency-3k")!;

/** The agency workflow. A verified client result is a fourth step to add once one is approved. */
const AGENCY_STEPS = [
  {
    title: "Scope the client work",
    text: "Review one prospect page for 5 credits. A 100-page crawl uses 25 credits. Show which issues affect templates or important pages before quoting a fix.",
  },
  {
    title: "Share the evidence",
    text: "Open an affected URL with the client. Share the supported report or export — Competitor Analysis can be shared by link under your agency's name. Ask about custom team reporting if the client requires your branding on audit reports.",
  },
  {
    title: "Assign and retest",
    text: `Record the issue, affected pages, owner and due date. Crawl the same scope after delivery and compare the remaining findings. The ${AGENCY.label} plan's ${AGENCY.credits.toLocaleString()} credits cover about ${(Math.floor(AGENCY.credits / 5) * 20).toLocaleString()} crawled pages a month across multiple crawls, with no other spend.`,
  },
];

const STATS = [
  { value: String(FEATURES.length), label: "tools on one credit balance" },
  { value: "63", label: "Page Audit rules per page" },
  { value: "1,000", label: "pages at most per crawl, depending on plan" },
  { value: "100", label: "free credits a month for 3 months — Google rank tracking only" },
];

const PERSONAS = [
  {
    icon: Building2,
    title: "Agencies",
    text: "Audit a prospect's site before the pitch, and every client's on the same schedule. Exports drop into the report you already send.",
    next: { href: "#agencies", label: "See the client report workflow" },
  },
  {
    icon: Users,
    title: "In-house SEO",
    text: "Turn a vague 'the site has issues' into a list with counts against it — and a comparison with the pages above you.",
    next: { href: "/competitor-analysis", label: "Compare a page with rivals" },
  },
  {
    icon: Code2,
    title: "Developers and owners",
    text: "Find the broken links, the 4MB hero images and the pages nothing links to, without learning an SEO platform first.",
    next: { href: "#checklist", label: "Open the issue checklist" },
  },
];

const BENEFITS = [
  {
    icon: Wallet,
    title: "One credit balance",
    text: "On paid plans, audits, analyses, keyword research and rank tracking all spend the same credits.",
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
    title: "Exports by tool",
    text: "PDF or CSV for the site audit, PDF for the page audit, and CSV, JSON or Markdown for competitor analysis — so the findings live in your stack.",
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
  "Audits of your own URLs",
  "Full Keyword Magic result pages",
  "CSV and PDF export",
  "Cancel anytime",
];

const FAQS = [
  {
    q: "What is an SEO audit?",
    a: "An SEO audit checks whether search engines can reach and understand your pages. It identifies technical issues, content gaps and links that need attention so you can decide what to fix first.",
  },
  {
    q: "How do I audit a website for SEO?",
    a: "Crawl the site, check indexing and crawl access, and map internal links. Review priority pages, compare them with competing results and check AI visibility. Assign each fix and recrawl once it ships.",
  },
  {
    q: "Can ChatGPT do an SEO audit?",
    a: "ChatGPT can help interpret a report and draft fixes. Use a crawler and performance measurements to collect evidence first. On a completed FreeSERP Page Audit, you can ask which issue to fix first for 5 credits per question.",
  },
  {
    q: "What are the best SEO audit tools for agencies?",
    a: "Compare crawl limits, branded reports, client access, export formats and the cost of repeating each audit. Try the same client brief in two tools and check whether a developer can act on the report.",
  },
  {
    q: "Is there a free SEO audit tool here?",
    a: "You can use the interactive demo and view an example report without an account. Running an audit of your own site requires a paid plan. The separate Google rank tracking trial does not include audits.",
  },
  {
    q: "Which issues should I fix first?",
    a: "Start with important pages that cannot be crawled or indexed as intended. Then review widespread template problems, broken links and mobile performance. Rank tasks by severity, affected pages and business value.",
  },
  {
    q: "What does the technical SEO audit checklist cover?",
    a: "Review crawl access, indexing directives, canonicals, HTTPS, status codes, mobile rendering, performance and internal links. Confirm actual index status in Search Console and check the same URLs after fixes.",
  },
  {
    q: "Can I put my brand on a client report?",
    a: "Custom team plans offer branded reporting. Confirm the specific audit and export format with the team before choosing a plan. A named share link for Competitor Analysis is a separate option.",
  },
  {
    q: "Does an audit check AI visibility and Google Maps?",
    a: "The AEO & GEO audit reviews access and citations for selected AI engines — ChatGPT, Gemini, Google AI Overviews, Perplexity and Claude, from 105 credits with one engine. The Google Maps audit reviews your Business Profile, nearby competitors and a local rank grid for 95 credits. They run separately on the same paid balance.",
  },
  {
    q: "How often should I repeat an audit?",
    a: "Check important pages after major edits and recrawl after a migration or release. A monthly review suits frequently updated sites. A quarterly check can work for quieter sites. Verify critical fixes promptly.",
  },
  {
    q: "Does an SEO audit change my rankings?",
    a: "An audit reads your site and reports what it finds. You choose which changes to publish. Compare technical findings and keyword performance after the work, allowing for changes in demand and competing pages.",
  },
  {
    q: "What should a complete SEO audit checklist cover?",
    a: "Indexing (are your important pages in Google at all), crawlability (robots.txt, XML sitemap, noindex and canonical tags), security (HTTPS and SSL), rankings and traffic, site architecture (internal links, orphan pages, crawl depth, URL structure), on-page SEO (titles, meta descriptions, headings, keyword use, alt text), content quality and freshness, mobile-friendliness, page speed and Core Web Vitals, backlinks and authority, and how you stack up against the pages ranking above you.",
  },
  {
    q: "Does the audit check mobile-friendliness and Core Web Vitals?",
    a: "Yes. The Page Audit checks the mobile viewport, tap target size and font size, runs PageSpeed for both mobile and desktop, and reports Core Web Vitals alongside load time and page size. These are lab measurements, not field data. Competitor Analysis and the Keyword Score Checker put the same speed figures beside your target keyword.",
  },
  {
    q: "Does it look at backlinks?",
    a: "Competitor Analysis and the Keyword Score Checker report domain authority, page authority and backlink counts to the domain and the ranking page, which is usually enough to tell whether authority is the gap holding a page back. It is an authority comparison rather than a link-by-link backlink audit.",
  },
  {
    q: "Why include competitors in an SEO audit?",
    a: "A technical audit tells you what is broken; a competitive audit tells you what is missing. A page can pass every check and still sit below a rival with deeper content, faster load times or more authority. Comparing yourself with the pages that outrank you shows which gaps are worth investigating first.",
  },
  {
    q: "What should I do after the audit?",
    a: "Turn the findings into an action plan: group them by issue, decide what to fix first, and give each fix an owner. Export the report for whoever needs to sign it off. Once changes ship, re-crawl to confirm the issues are gone and watch the affected keywords in Keywords. Treat score improvements and search performance as separate outcomes.",
  },
  {
    q: "What do I get on the free plan?",
    a: `Google rank tracking: projects, Google keywords, manual rank checks and rank history, with 100 credits a month for your first 3 months and no credit card. Audits, competitor analysis, internal link analysis and keyword research are on paid plans — ${STARTER.label} is $${STARTER.price}/month.`,
  },
  {
    q: "What does each tool cost in credits?",
    a: "A website crawl is 5 credits per 20 pages (minimum 20), so 100 pages is 25. A page audit is 5 credits, and a follow-up question on it is 5 more. Competitor analysis is 25 an analysis, internal link analysis is 10 a crawl, the Keyword Score Checker is 15 a page, and the Keyword Magic Tool is 35 a search — 190 for the fuller result page on a paid plan. An AEO & GEO audit starts at 105 (ChatGPT alone; each engine adds to it), and a Google Maps audit is 95.",
  },
  {
    q: "How many pages will the site audit crawl?",
    a: "Up to 1,000 pages per crawl, depending on plan. It starts at the URL you give it and follows internal links outward with a real browser, so what it audits is what a visitor can actually reach. Bigger sites need more than one crawl.",
  },
  {
    q: "Is the keyword data real or AI-generated?",
    a: "Real. Search volume, difficulty and CPC come from a keyword database in a single lookup per search. AI is deliberately kept out of that part — it cannot know a real search volume, and a made-up one is worse than none.",
  },
  {
    q: "What is the difference between Page Audit and Keyword Score Checker?",
    a: "Page Audit grades a page on its own merits across 63 rules in six categories. The Keyword Score Checker scores that same page against one target keyword, including page speed and an authority lookup — it answers 'is this page built to rank for this term', not 'is this page healthy'.",
  },
  {
    q: "Do I need a credit card to start?",
    a: `No. The free plan needs no card. ${STARTER.label} is $${STARTER.price}/month and plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.`,
  },
];

/** "Which SEO audit tool fits your project?" — reviewed on COMPARE_DATE. */
const COMPARE_DATE = "December 16, 2026";
const TOOL_ROWS: { name: string; href: string; fit: string; inspect: string; access: string }[] = [
  {
    name: "FreeSERP",
    href: "/pricing",
    fit: "Teams moving between technical, page, local and AI audits.",
    inspect: "Site crawl, 63-rule Page Audit, rival columns, link graph, AI citations and Maps profile audit on one balance.",
    access: `Sample open to all. ${STARTER.label} $${STARTER.price}/mo billed monthly, or $${STARTER.annual * 12}/year, ${STARTER.credits} credits.`,
  },
  {
    name: "SEOptimer",
    href: "https://www.seoptimer.com",
    fit: "Agencies building a branded prospect report.",
    inspect: "Review white-label PDFs, bulk reporting and lead capture through an embedded checker.",
    access: "Check current packaging and limits.",
  },
  {
    name: "Semrush",
    href: "https://www.semrush.com/siteaudit/",
    fit: "A quick initial check with an option for ongoing site analysis.",
    inspect: "Compare the SEO and AI search snapshot with the project crawl, history and issue reports.",
    access: "The free checker and full Site Audit cover different scopes.",
  },
  {
    name: "SEO Site Checkup",
    href: "https://seositecheckup.com",
    fit: "A first check with competitor context.",
    inspect: "Review the optional competitor field, technical results and separate AI visibility features.",
    access: "Confirm free usage frequency and reporting entitlements.",
  },
  {
    name: "Ahrefs",
    href: "https://ahrefs.com/site-audit",
    fit: "Technical discovery and AI crawler readiness.",
    inspect: "Review AI bot access, visibility of content without JavaScript and structured data issues.",
    access: "Compare verified-site allowance and crawl frequency with your actual needs.",
  },
  {
    name: "Seobility",
    href: "https://www.seobility.net/en/",
    fit: "Scheduled crawls and issue exports across many URLs.",
    inspect: "Compare prioritization and per-page checks. Look at automated crawl scheduling, CSV and PDF export.",
    access: "The vendor describes up to 100,000 pages depending on plan. Check the selected tier.",
  },
];

/** Figures from the public sample report (Brightpeak Outdoor, fictional). */
const SAMPLE_FIGURES = [
  { v: "C+", k: "Grade" },
  { v: "22", k: "Pages" },
  { v: "55", k: "Issues" },
  { v: "16", k: "Fix groups" },
];
const SAMPLE_ISSUES = [
  { issue: "Images missing alt text", pages: 6 },
  { issue: "Canonical tag missing", pages: 4 },
  { issue: "Missing description", pages: 3 },
  { issue: "Slow mobile LCP", pages: 1 },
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
  const url = `${SITE}/audit-suite`;
  // One graph. Offers mirror the visible plan cards (monthly) plus Starter's
  // annual price. No $0 offer until a free single-page check actually works.
  const offers = [
    {
      "@type": "Offer",
      name: `${STARTER.label} annual subscription`,
      price: (STARTER.annual * 12).toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: { "@type": "UnitPriceSpecification", price: (STARTER.annual * 12).toFixed(2), priceCurrency: "USD", billingDuration: "P1Y" },
    },
    ...CREDIT_PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.label} monthly subscription`,
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      url: `${SITE}/pricing`,
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price.toFixed(2), priceCurrency: "USD", billingDuration: "P1M" },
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
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#app` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "FreeSERP SEO Audit Tools",
        description: DESCRIPTION,
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": `${SITE}/#organization` },
        offers,
        featureList: FEATURES.map((f) => f.kicker),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "SEO Audit Tools", item: url },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: "How to audit a website for SEO in 6 steps",
        step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text, url: `${url}#step-${i + 1}` })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Nav solid />

      <main>
        {/* ── hero ─────────────────────────────────────────────────────────
            The announcement pill opens the page. The screenshot is
            the Full Website Audit mid-crawl. The finished report is the first
            block in the toolkit below — the flagship tool, in both its states. */}
        <section id="top" className="relative pt-28 pb-6 sm:pt-36">
          <div className={`${WRAP} text-center`}>
            <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-[var(--muted)]">
              <ol className="flex flex-wrap items-center justify-center gap-1.5">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="text-[var(--ink)]">
                  SEO Audit Tools
                </li>
              </ol>
            </nav>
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

            <h1 className="ads-h1 mx-auto mt-7 max-w-[22ch]">
              SEO audit tools for your site, pages, AI search and Maps
            </h1>

            <p className="ads-lead mx-auto mt-6 max-w-[60ch]">
              Choose an SEO audit tool for one page or your whole site. Compare your page with top
              results, map internal links and see which sources AI answers cite. Paid tools share one
              balance.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={SAMPLE_REPORTS.audit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ads-btn ads-btn-lg ads-btn-ghost"
              >
                View sample SEO audit report
              </a>
              <a href="#pricing" className="ads-btn ads-btn-lg ads-btn-ghost">
                Compare audit plans
              </a>
            </div>
            <p className="mt-4 text-[13.5px] text-[var(--body)]">
              Try the demo and sample report without an account. Auditing your own URL requires a paid
              plan.
            </p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">
              {STARTER.label} includes {STARTER.credits} credits per month at ${STARTER.price}/mo, billed
              monthly or ${STARTER.annual * 12}/year.
            </p>
            <p className="mt-3 text-[13px] font-semibold">
              9 tools · 63 Page Audit rules · Up to 1,000 pages per crawl, depending on plan
            </p>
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
            <p className="mx-auto mt-4 max-w-[70ch] text-center text-[13px] text-[var(--muted)]">
              Example site crawl in progress, from a demo workspace with invented data. Open a finding to
              see the affected URLs, prioritize fixes and check the same pages again after publishing.
            </p>
          </div>
        </section>

        <DemoSection
          title="Try the SEO audit tools with example data"
          sub="Example data only — nothing runs on your site and no credits are spent. The AI search and Google Maps audits are shown further down, with links to their own pages."
          tabs={[
            { label: "Site audit", demo: <SiteAuditDemo runLabel="Run example crawl" /> },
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
                  <a href={p.next.href} className={`mt-4 inline-block text-[14px] ${LINK}`}>
                    {p.next.label} →
                  </a>
                </div>
              ))}
            </div>

            <nav aria-label="On this page" className="mt-10">
              <ul className="flex flex-wrap justify-center gap-2.5 text-[13.5px] font-medium">
                {[
                  ["#tools", "Tools"],
                  ["#workflow", "Workflow"],
                  ["#technical", "Technical checks"],
                  ["#report", "Sample report"],
                  ["#agencies", "Agencies"],
                  ["#compare", "Compare tools"],
                  ["#pricing", "Pricing"],
                  ["#faq", "FAQs"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="ads-chip hover:bg-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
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
              title="Nine SEO audit tools on one credit balance"
              sub="Six audit and analysis tools first — crawl, page, competitors, internal links, AI search and Google Maps — then three research and follow-up tools. Each counts differently: a crawl has a page limit, and the 63 checks are Page Audit rules."
            />
          </div>

          <div className={`${WRAP} mt-14 space-y-20 sm:space-y-28`}>
            {FEATURES.map((f, i) => {
              const [before, after] = f.body.split(f.link.text);
              return (
              <article key={f.key} id={f.key} className="scroll-mt-24">
                {i === 6 && (
                  <h3 className="ads-h3 mb-14 text-center text-[var(--muted)]">Research and follow-up</h3>
                )}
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
        <section id="workflow" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="How"
              name="Step by step"
              title="How to audit a website for SEO in 6 steps"
              sub="The order the tools above are built for: technical blockers first, then structure, pages, competitors and AI search."
            />
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.name} id={`step-${i + 1}`} className="ads-card scroll-mt-24 p-7">
                  <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--surface)] text-[15px] font-semibold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{s.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-6 max-w-[66ch] text-center text-[14.5px] leading-[1.6] text-[var(--body)]">
              Local business? Add the{" "}
              <a href="/google-maps-audit" className={LINK}>
                Google Maps audit
              </a>{" "}
              for your Business Profile, nearby competitors and a local rank grid.
            </p>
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
              title="SEO audit checklist"
              sub="Eight groups, from indexing to AI search, the FreeSERP tool that checks each one, and the next step. Combine the tool output with intent, traffic and conversion evidence before deciding what to change."
            />
            {[
              { id: "technical", title: "Technical SEO audit checklist", groups: CHECKLIST.slice(0, 5) },
              { id: "content-checks", title: "Content, authority and AI readiness", groups: CHECKLIST.slice(5) },
            ].map((part) => (
              <div key={part.id} id={part.id} className="scroll-mt-24">
                <h3 className="ads-h3 mt-12 text-center">{part.title}</h3>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {part.groups.map((g) => (
                    <div key={g.title} className="ads-card p-7">
                      <h4 className="text-[17px] font-semibold tracking-[-0.5px]">{g.title}</h4>
                      <p className="mt-1 text-[13px] font-medium text-[var(--muted)]">
                        Checked by:{" "}
                        {g.tools.map((t, k) => (
                          <span key={t.href}>
                            {k > 0 && " and "}
                            <a href={t.href} className={LINK}>
                              {t.name}
                            </a>
                          </span>
                        ))}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--body)]">{g.text}</p>
                      <p className="mt-2 text-[14px] leading-[1.55]">
                        <b className="font-semibold">Next step:</b> {g.next}
                      </p>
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
            ))}
            <p className="mx-auto mt-8 max-w-[66ch] text-center text-[14px] leading-[1.6] text-[var(--muted)]">
              Confirm actual index status in Search Console; a crawl can&rsquo;t see Google&rsquo;s index. Absent
              data is shown as unavailable, never as a pass or a fail. For local businesses, also review the{" "}
              <a href="/google-maps-audit" className={LINK}>
                Google Business Profile
              </a>
              .
            </p>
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
            <ol className="mx-auto mt-12 grid max-w-[900px] gap-4 md:grid-cols-3">
              {AGENCY_STEPS.map((s, i) => (
                <li key={s.title} className="ads-card p-7">
                  <span aria-hidden className="text-[13px] font-semibold text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SampleReport
          {...SAMPLE_REPORTS.audit}
          downloadOpensReport
          copy={{
            ...SAMPLE_REPORTS.audit.copy,
            title: "Explore a sample SEO audit report",
            description:
              "The grade summarizes the site; open any issue to see the affected URLs behind it. The sample uses a fictional store, Brightpeak Outdoor, filled with example data.",
            download: "Open report to download PDF",
          }}
          spacing="pb-8"
        />
        <section aria-label="What the sample report shows" className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="ads-card mx-auto max-w-[760px] p-7">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[var(--muted)] uppercase">
                Brightpeak Outdoor · fictional example
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SAMPLE_FIGURES.map((f) => (
                  <div key={f.k} className="rounded-[14px] bg-[var(--surface)] p-4">
                    <dd className="text-[26px] font-semibold tracking-[-0.5px]">{f.v}</dd>
                    <dt className="text-[13px] text-[var(--muted)]">{f.k}</dt>
                  </div>
                ))}
              </dl>
              <table className="mt-5 w-full text-left text-[14px]">
                <caption className="mb-2 text-left text-[15px] font-semibold">Affected pages by issue</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Issue</th>
                    <th scope="col">Pages</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_ISSUES.map((r) => (
                    <tr key={r.issue} className="border-t border-[#46484d14]">
                      <th scope="row" className="py-2 font-normal">{r.issue}</th>
                      <td className="w-1/2 py-2">
                        <span className="flex items-center gap-3">
                          <span aria-hidden className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${(r.pages / 6) * 100}%` }} />
                          <b>{r.pages}</b>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-[14px] leading-[1.6] text-[var(--body)]">
                Open the six pages with missing image text. Describe useful images and leave decorative
                ones with empty alt text. Check the rendered HTML after the change. Prioritize by
                severity, business value and reach; a better grade and better search performance are
                separate outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* ── which tool fits ─────────────────────────────────────────── */}
        <section id="compare" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="Other tools"
              title="Which SEO audit tool fits your project?"
              sub={`FreeSERP publishes this comparison. Reviewed ${COMPARE_DATE}. Vendors count factors, issues and pages differently, so the numbers aren't equivalent.`}
            />
            <div className="ads-card mt-12 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-[14px] leading-[1.5]">
                <thead>
                  <tr className="border-b border-[#46484d14] text-[13px] text-[var(--muted)]">
                    <th scope="col" className="px-5 py-4 font-medium">Product</th>
                    <th scope="col" className="px-5 py-4 font-medium">Good fit</th>
                    <th scope="col" className="px-5 py-4 font-medium">What to inspect</th>
                    <th scope="col" className="px-5 py-4 font-medium">Access or caveat</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOL_ROWS.map((t) => (
                    <tr key={t.name} className="border-b border-[#46484d14] align-top last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">
                        <a
                          href={t.href}
                          {...(t.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                          className={LINK}
                        >
                          {t.name}
                        </a>
                      </th>
                      <td className="px-5 py-4 text-[var(--body)]">{t.fit}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{t.inspect}</td>
                      <td className="px-5 py-4 text-[var(--body)]">{t.access}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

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
              sub="One balance covers every audit, analysis and keyword search — and the rank trackers too. Prices below are billed monthly; annual billing and the Lite plan are on the pricing page. Plan eligibility and available credits are checked before any audit runs."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <article className="ads-card flex flex-col p-7">
                <h3 className="text-[15px] font-semibold">Free</h3>
                <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">
                  Google rank tracking only — no audits
                </p>
                <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
                  $0<span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
                </p>
                <p className="mt-2 text-[12.5px] text-[var(--muted)]">
                  100 credits a month for your first 3 months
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
                      /mo billed monthly
                    </span>
                  </p>
                  <p
                    className={`mt-2 text-[12.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}
                  >
                    {plan.credits.toLocaleString()} credits — about{" "}
                    {(Math.floor(plan.credits / 5) * 20).toLocaleString()} pages across multiple crawls, with no other spend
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
                  A single crawl stops at your plan&rsquo;s page limit (up to 1,000), so bigger sites need
                  several runs. Not sure which balance covers your client list? Tell us the sites and we
                  will size it for you.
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

        {/* ── faq ──────────────────────────────────────────────────────────
            Plain <details>: keyboard-accessible and announced correctly for
            free, open before React would have loaded, and Ctrl+F still finds a
            closed answer in Chrome. */}
        <section id="faq" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="FAQ"
              name="Answers"
              title="SEO audit FAQs"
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
            <h2 className="ads-h2 mx-auto mt-6 max-w-[15ch]">Find the first issue to fix</h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-white/60">
              Nine SEO audit tools on one credit balance. Explore the sample report, then pick the plan
              that covers your sites — {STARTER.label} is ${STARTER.price}/month.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={SAMPLE_REPORTS.audit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ads-btn ads-btn-lg ads-btn-primary"
              >
                View sample report
              </a>
              <a href="#pricing" className="ads-btn ads-btn-lg ads-btn-ghost">
                Compare audit plans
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
