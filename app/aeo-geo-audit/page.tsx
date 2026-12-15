import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarClock,
  Check,
  ChevronDown,
  Code2,
  FileDown,
  FileText,
  History,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { TESTIMONIALS } from "@/components/home/data";
import { CREDIT_PLANS, FREE_CREDITS, FREE_MONTHS } from "@/app/pricing/PricingPlans";
import { Cta } from "./Cta";
import { SignupPopup } from "./SignupPopup";
// Same `.cmpa-` design system as /competitor-analysis, imported rather than
// copied so the ad pages share one theme. aeo.css adds this page's visuals.
import "../competitor-analysis/ads.css";
import "./aeo.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { AeoDemo } from "@/components/demos/AeoDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /aeo-geo-audit — paid-acquisition landing page for the AEO & GEO audit.
 *
 * Every claim is taken from freeserp-backend-v2/src/modules/aeo-audit:
 * engine/checks (7 scored categories), engine/scoring/config.ts (AEO and GEO
 * weights, severity points, the cap at 40 when robots.txt blocks Googlebot or
 * the answer bots), engine/checks/crawl-access/ai-crawlers.ts (exact bot
 * names), engine/visibility (10 questions per engine, 5 engines measured,
 * cited / read / named / absent), engine/report.ts (fixes ranked by points per
 * effort), credits/catalog.ts ((9 base + 12 per engine unit) × CREDIT_PRICE_MULTIPLIER 5). Things the tool
 * does NOT do — share links, CSV, AI grading of the writing, measuring
 * Copilot — are deliberately never claimed.
 *
 * The chat card, robots.txt, matrix and fix list are illustrative mock ups
 * built in HTML/CSS (no screenshot exists for this tool), each marked
 * "Example".
 */

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// No free tier for audits yet. Once one exists, switch the title to
// "Free AEO & GEO Audit Tool – AI Visibility Score | FreeSERP".
const TITLE = "AEO & GEO Audit Tool: Check If AI Cites Your Site | FreeSERP";
const DESCRIPTION =
  "Run an AEO & GEO audit: test 9 AI crawlers, schema and answer-first content, then see if ChatGPT, Perplexity, Gemini & AI Overviews cite you. Fixes ranked.";

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AEO audit",
    "GEO audit",
    "GEO audit tool",
    "AEO audit tool",
    "AI visibility audit",
    "GEO checker",
    "AEO checker",
    "AI readiness checker",
    "AI crawler access checker",
    "answer engine optimization",
    "generative engine optimization",
    "AI search audit",
    "AI crawler robots.txt",
    "GPTBot",
    "Google-Extended",
    "AI Overviews optimization",
    "get cited by ChatGPT",
    "AEO checklist",
    "GEO audit checklist",
  ],
  alternates: { canonical: "/aeo-geo-audit" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/aeo-geo-audit",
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
  return withSeoMeta("/aeo-geo-audit", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT
   ══════════════════════════════════════════════════════════════════════════ */

const HERO_POINTS = [
  "An AEO score and a GEO score",
  "Checks across 7 categories",
  "Real answers from 5 AI engines",
  "Fixes ranked by points per effort",
];

const ENGINES = ["ChatGPT", "Claude", "Perplexity", "Gemini", "AI Overviews"];

const BOT_GROUPS: { name: string; bots: { name: string; blocked?: boolean }[] }[] = [
  { name: "Search bots", bots: [{ name: "Googlebot" }, { name: "Bingbot" }] },
  {
    name: "AI answer bots",
    bots: [{ name: "OAI-SearchBot" }, { name: "PerplexityBot", blocked: true }, { name: "Claude-SearchBot" }],
  },
  {
    name: "AI training bots",
    bots: [{ name: "GPTBot" }, { name: "ClaudeBot" }, { name: "Google-Extended" }, { name: "CCBot" }],
  },
];

/** Blog guides this page links to — every slug confirmed in the live sitemap. */
const GUIDE = {
  llmsTxt: "/blog/llms-txt-explained-guide-geo-2026-freeserp",
  schema: "/blog/schema-markup-for-ai-search-2026-freeserp-guide",
  checklist: "/blog/ai-search-optimization-checklist-freeserp",
  entity: "/blog/entity-seo-missing-piece-ai-visibility-freeserp",
  aiOverviews: "/blog/how-rank-ai-overviews-freeserp-guide",
};

const CRAWL_POINTS: React.ReactNode[] = [
  "Every bot tested on every page in the audit",
  "The exact Disallow line quoted, with the fix to paste",
  "Sitemap, robots.txt reachability, cookie-redirect loops",
  <>
    llms.txt checked — and a template if you have none (
    <InLink href={GUIDE.llmsTxt}>what llms.txt is</InLink>)
  </>,
];

/** The direct answer under the hero, and the SEO / AEO / GEO comparison. */
const COMPARE = [
  {
    name: "SEO",
    goal: "Rank your pages in the search results",
    measured: "Crawling and indexing, titles and meta tags, links, speed, keyword positions",
    fix: "Indexing problems, on-page basics, internal links and page speed",
  },
  {
    name: "AEO",
    goal: "Be the answer a search engine or AI assistant lifts into its reply",
    measured: "Question-style headings, a direct answer up top, lists, tables, FAQ and schema markup",
    fix: "Put a one- or two-sentence answer under each question heading and mark up FAQs",
  },
  {
    name: "GEO",
    goal: "Get your brand cited as a source in AI-generated answers",
    measured: "AI crawler access, entity and trust signals, and whether AI engines actually cite you",
    fix: "Unblock the AI answer bots, define your organisation, name authors and show reviews",
  },
];

/** Where an engine reads from and how its answer is taken: aeo-audit scoring/config.ts ENGINES and visibility/dataforseo.ts. */
const ENGINE_DETAILS = [
  {
    name: "ChatGPT",
    crawler: "OAI-SearchBot fetches pages for ChatGPT search; GPTBot collects training data.",
    cited:
      "The answer is the one the ChatGPT app gives, with the sources it shows. Cited means the answer links to your site.",
  },
  {
    name: "Claude",
    crawler: "Claude-SearchBot fetches pages for Claude's web search; ClaudeBot collects training data.",
    cited:
      "Asked through Anthropic's Claude model with web search turned on. Cited means the answer links to your site.",
  },
  {
    name: "Perplexity",
    crawler: "PerplexityBot fetches the pages Perplexity answers from.",
    cited:
      "Asked through Perplexity's Sonar model with web search, in your site's country. Cited means the answer links to your site.",
  },
  {
    name: "Gemini",
    crawler: "Googlebot crawls the site; Google-Extended decides whether Gemini may train on and ground answers in it.",
    cited:
      "The answer is the one the Gemini app gives, with the sources it shows. Cited means the answer links to your site.",
  },
  {
    name: "Google AI Overviews",
    crawler: "Googlebot — the same crawler as Google Search, so blocking it hides you from both.",
    cited: (
      <>
        Read from Google&rsquo;s results page with the AI Overview loaded. Cited means the Overview
        links to your site; a search that shows no AI Overview is marked as such, not as absent.{" "}
        <InLink href={GUIDE.aiOverviews}>How to rank in AI Overviews</InLink>
      </>
    ),
  },
];

/** Grade bands used by the report (A 90+ … F under 60). */
const GRADES = [
  { g: "A", range: "90–100" },
  { g: "B", range: "80–89" },
  { g: "C", range: "70–79" },
  { g: "D", range: "60–69" },
  { g: "F", range: "under 60" },
];

/** How to improve the GEO score: each maps to real audit rules (checkId in aeo-audit engine/checks). */
const IMPROVE = [
  {
    title: "Unblock the AI answer bots",
    category: "Crawl access · 20% of GEO",
    text: "Allow OAI-SearchBot, PerplexityBot and Claude-SearchBot in robots.txt. Blocking them is high severity and caps both scores at 40. Blocking training bots such as GPTBot or Google-Extended is a choice you can keep.",
    href: GUIDE.checklist,
    link: "AI search optimization checklist",
  },
  {
    title: "Add Organization schema with sameAs links",
    category: "Structured data · 15% of GEO",
    text: "Define your organisation in JSON-LD and list your profiles elsewhere as sameAs, so AI engines can tie your site to one clear entity. The audit also checks WebSite, Article, FAQPage and breadcrumb markup.",
    href: GUIDE.schema,
    link: "Schema markup for AI search",
  },
  {
    title: "Write answer-first headings",
    category: "Content structure · 10% of GEO, 25% of AEO",
    text: "One H1, headings in order, headings phrased the way people ask, and the direct answer in the first sentence or two underneath. This is what lets an engine lift your page into its reply.",
    href: GUIDE.aiOverviews,
    link: "How to rank in AI Overviews",
  },
  {
    title: "Name your authors and date your pages",
    category: "Entity & trust 25% · Freshness 10% of GEO",
    text: "Show a named author on articles, a visible publish or update date that is also declared in the page's data, and keep articles updated within the last two years.",
    href: GUIDE.entity,
    link: "Entity SEO for AI visibility",
  },
  {
    title: "Show customer reviews or testimonials",
    category: "Entity & trust · 25% of GEO",
    text: "Reviews are one of the trust signals the audit looks for, next to a real About page, easy-to-find contact details and one consistent brand name.",
    href: GUIDE.entity,
    link: "Entity SEO for AI visibility",
  },
  {
    title: "Add an llms.txt file",
    category: "Crawl access · low severity",
    text: "A short Markdown file at your site's root that says what the site is and links its key pages. Few engines read it yet, so treat it as a cheap extra — the audit hands you a template if you have none.",
    href: GUIDE.llmsTxt,
    link: "llms.txt explained",
  },
];

/** The seven categories and their share of each score — scoring/config.ts. */
const WEIGHTS = [
  { name: "Crawl access", aeo: 20, geo: 20 },
  { name: "Rendering", aeo: 10, geo: 10 },
  { name: "Structured data", aeo: 20, geo: 15 },
  { name: "Content structure", aeo: 25, geo: 10 },
  { name: "Entity & trust", aeo: 10, geo: 25 },
  { name: "Freshness", aeo: 5, geo: 10 },
  { name: "Technical basics", aeo: 10, geo: 10 },
];

/** Severity points per failing rule — scoring/config.ts. */
const SEVERITY = [
  { name: "Critical", pts: 8 },
  { name: "High", pts: 5 },
  { name: "Medium", pts: 3 },
  { name: "Low", pts: 1 },
];

type Mark = "cited" | "read" | "named" | "absent";
type Cell = { m: Mark; pos?: number };

/** The example matrix: one row per question, one cell per engine. */
const MATRIX: { q: string; cells: Cell[] }[] = [
  {
    q: "best crm for small sales teams",
    cells: [{ m: "cited", pos: 1 }, { m: "read" }, { m: "cited", pos: 2 }, { m: "named" }, { m: "absent" }],
  },
  {
    q: "crm with email tracking",
    cells: [{ m: "read" }, { m: "absent" }, { m: "cited", pos: 3 }, { m: "absent" }, { m: "read" }],
  },
  {
    q: "how to choose a crm",
    cells: [{ m: "absent" }, { m: "absent" }, { m: "named" }, { m: "absent" }, { m: "cited", pos: 4 }],
  },
  {
    q: "cheapest crm for startups",
    cells: [{ m: "cited", pos: 2 }, { m: "named" }, { m: "absent" }, { m: "read" }, { m: "absent" }],
  },
  {
    q: "crm that works with gmail",
    cells: [{ m: "absent" }, { m: "read" }, { m: "cited", pos: 1 }, { m: "absent" }, { m: "cited", pos: 2 }],
  },
];
const CELLS = MATRIX.flatMap((r) => r.cells);
const CITED = CELLS.filter((c) => c.m === "cited").length;

const CITED_INSTEAD = [
  { d: "competitor-a.com", n: 7 },
  { d: "review-site.com", n: 5 },
  { d: "competitor-b.com", n: 3 },
];

const FIXES = [
  {
    title: "Allow PerplexityBot in robots.txt",
    sev: "Critical",
    gain: "+8 AEO · +8 GEO",
    effort: "Low effort",
    where: "robots.txt",
  },
  {
    title: "Add FAQ schema to question pages",
    sev: "High",
    gain: "+5 AEO · +3 GEO",
    effort: "Medium effort",
    where: "6 / 21 pages",
  },
  {
    title: "Open pages with a direct answer",
    sev: "High",
    gain: "+4 AEO · +2 GEO",
    effort: "Medium effort",
    where: "12 / 21 pages",
  },
  {
    title: "Add named authors to articles",
    sev: "Medium",
    gain: "+1 AEO · +4 GEO",
    effort: "Low effort",
    where: "8 / 21 pages",
  },
];

const OUTPUT_POINTS = [
  "What was found, why it matters and how to fix it — per rule",
  "What got fixed and what newly broke since the last audit",
  "Readiness per engine, incl. Copilot — clearly labelled an estimate",
  "The whole report as a PDF",
];

const CHIPS = [
  "SaaS products",
  "agencies",
  "local businesses",
  "e-commerce stores",
  "publishers and blogs",
  "B2B services",
  "clinics and practices",
  "consultants",
  "marketplaces",
  "documentation sites",
];

const STEPS = [
  {
    n: "01",
    title: "Enter your website",
    text: "Type the domain and pick how deep to go — 5, 10 or 20 pages besides the homepage. About, contact, FAQ, pricing and your newest articles are read first.",
  },
  {
    n: "02",
    title: "Pick the AI engines",
    text: "Choose which of ChatGPT, Claude, Perplexity, Gemini and AI Overviews to ask. The credit cost is shown before you start.",
  },
  {
    n: "03",
    title: "Crawl, check, ask",
    text: "Your pages are crawled politely, respecting robots.txt, every check runs, and ten questions go to each engine you picked. Most audits finish in 2–5 minutes.",
  },
  {
    n: "04",
    title: "Fix, then re-audit",
    text: "Work down the Fix first list, then run the audit again — the report shows what got fixed, what broke and how both scores moved.",
  },
];

const STATS = [
  { value: "7", label: "scored categories" },
  { value: "5", label: "AI engines asked" },
  { value: "10", label: "questions per engine" },
  { value: "$9", label: "a month for 500 credits" },
];

const BENEFITS: { icon: LucideIcon; title: string; text: string; link?: { href: string; label: string } }[] = [
  {
    icon: Sparkles,
    title: "Copy-paste fixes",
    text: "A blocked bot comes back with the exact robots.txt line to change, and a missing llms.txt with a template to start from.",
  },
  {
    icon: Users,
    title: "See who is cited instead",
    text: "The domains AI engines cite in your place are listed, so you know whose content you are actually up against.",
  },
  {
    icon: RefreshCw,
    title: "Re-run after you ship",
    text: "Run the audit again and the report lines up against the last one — fixed issues, new problems and score changes.",
  },
  {
    icon: CalendarClock,
    title: "Answers change — track them",
    text: "AI answers move from run to run, so measured results are asked fresh every time rather than served from a cache.",
    link: { href: "/ai-rank-tracker", label: "Follow them between audits with the AI Rank Tracker" },
  },
  {
    icon: ShieldCheck,
    title: "Nothing invented",
    text: "An engine that cannot be reached shows as couldn't measure, not as zero, and engine readiness is labelled an estimate.",
  },
  {
    icon: Wallet,
    title: "One balance, every tool",
    text: "The same credits run rank tracking, AI visibility tracking, site audits, Maps audits and keyword research.",
  },
];

// AEO audits are paid-only (any paid plan), so nothing here may
// promise an audit on the free plan.
const FREE_POINTS = [
  "100 credits a month for your first 3 months",
  "Google rank tracking and history",
  "AEO audits from 105 credits on a paid plan",
  "No credit card required",
];

const PAID_POINTS = [
  "Audit every client site",
  "Ask all five engines",
  "History and run-to-run comparison",
  "Cancel anytime",
];

/** The cheapest audit: (9 base + one 1-unit engine at 12) × 5 — credits/catalog.ts. */
const CREDITS_PER_AUDIT = 105;
const STARTER = CREDIT_PLANS[0];

const FAQS = [
  {
    q: "What is a GEO audit?",
    a: "A GEO (generative engine optimisation) audit checks whether AI engines like ChatGPT, Claude, Perplexity and Gemini can reach, read and trust your site, and whether they actually cite it. FreeSERP's GEO audit scores seven categories out of 100, with entity and trust signals weighted most, and asks each engine you pick ten real questions to see who gets cited. It works as a GEO checker and an AEO checker in the same run.",
  },
  {
    q: "What is an AEO audit?",
    a: "An AEO (answer engine optimisation) audit checks whether your pages can be lifted straight into an answer: question-style headings, a direct answer in the first sentence or two, lists, tables, FAQ content and schema markup, on pages the crawlers can reach and read. In FreeSERP's AEO score, content structure counts most (25%), then crawl access and structured data (20% each).",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO gets your pages ranked in the search results. AEO gets a page used as the direct answer to a question. GEO gets your brand cited as a source in AI-generated answers. All three rest on the same base — pages that crawlers can reach, read without JavaScript and understand — which is why one audit can score AEO and GEO from the same checks.",
  },
  {
    q: "Is GEO replacing SEO?",
    a: "No — GEO builds on SEO. Google's AI Overviews read your pages through Googlebot, the same crawler as Google Search, so a site that is hard to crawl or index is hard for AI to cite too. That is why the audit tests Googlebot and Bingbot alongside the AI crawlers, and why blocking Googlebot caps both scores at 40.",
  },
  {
    q: "What are AEO and GEO, and how do they overlap?",
    a: "AEO — answer engine optimisation — is about making a page the answer: a clear, quotable reply that a search engine or AI assistant can lift straight into its response. GEO — generative engine optimisation — is about making your brand the source generative AI like ChatGPT, Claude, Perplexity and Gemini trusts enough to cite. They overlap heavily, because both depend on pages AI crawlers can reach, read without JavaScript and understand. The audit scores both out of 100 from the same checks, weighted differently: content structure counts most for AEO, entity and trust signals count most for GEO.",
  },
  {
    q: "Which AI crawlers does it check in robots.txt?",
    a: "Search bots (Googlebot, Bingbot), AI answer bots (OAI-SearchBot, PerplexityBot, Claude-SearchBot) and AI training bots (GPTBot, ClaudeBot, Google-Extended, CCBot) — each tested against your robots.txt on every audited page. A block is reported with the exact Disallow line and the fix. Blocking training bots can be a deliberate choice: the answer engines use separate crawlers, and blocking Google-Extended does not affect Google Search.",
  },
  {
    q: "What does answer-first content look like?",
    a: "Headings phrased the way people ask (“How much does it cost?”), with the direct answer in the first sentence or two underneath, then the detail. Short paragraphs that each make one point, lists or tables for steps and comparisons, and an FAQ section for the questions people ask most. The audit checks for one H1, headings in a logical order, question-style headings, answers placed right after the question, paragraph length, lists and tables, and FAQ content.",
  },
  {
    q: "Does schema markup help AI engines cite you?",
    a: "Structured data does not guarantee a citation, but it tells machines plainly who you are and what each page is. The audit checks that your JSON-LD parses, that your organisation is defined (with sameAs links to your profiles elsewhere), that the site has WebSite schema, that articles carry Article schema, that Q&A content is marked up as FAQPage, that breadcrumbs are marked up, and that required fields are filled in across 9 schema types.",
  },
  {
    q: "What entity and trust signals does it look for?",
    a: "Whether AI can tell who is behind the site and believe it: an About page that actually describes the business, easy-to-find contact details (and no placeholder ones), named authors on articles, customer reviews or testimonials, one consistent brand name, links to your profiles elsewhere declared as sameAs, and articles that link to the outside sources their claims rest on. Beyond what the audit checks, original data, specific figures and quotes from named experts all make a page more worth citing.",
  },
  {
    q: "Why do dates and freshness matter for AI answers?",
    a: "Prices, rules and best practice change, so engines that weigh freshness pass over pages that look abandoned. The audit checks that pages show a publish or update date and declare it in the page's data, that articles were updated within the last two years, that no date is set in the future, and that your sitemap carries lastmod dates that actually vary by page.",
  },
  {
    q: "Why does it check whether content works without JavaScript?",
    a: "The crawlers behind ChatGPT, Claude and Perplexity read the HTML your server sends and don't run JavaScript; Googlebot does, but later and not on every page. Text or links that only appear after scripts run are invisible to them, so they can't be quoted. The audit flags pages whose main content is empty in the raw HTML and links that only work with JavaScript.",
  },
  {
    q: "How do you measure whether AI cites my site?",
    a: "Ten questions a customer would ask are written from your homepage and About page, then put to each engine you pick — ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews — in your site's country and language. Each answer is marked cited (with the source position), read but not cited, named without a link, or absent, and the domains cited instead are listed. Answers are asked fresh on every run, so you can track citations over time rather than trust a single snapshot.",
  },
  {
    q: "Why do AI answers change when I test prompts myself?",
    a: "AI engines rarely give the same answer twice: wording, sources and the brands they mention shift from run to run, and your own account, chat history and location can shape what you see. The audit asks each question fresh in your site's country and language rather than serving a cached answer. ChatGPT and Gemini answers are taken from the apps themselves; Claude and Perplexity are asked through their models with web search turned on, so wording can differ from what the app shows you.",
  },
  {
    q: "How is the AEO and GEO score calculated?",
    a: "Every rule carries a severity worth 8 (critical), 5 (high), 3 (medium) or 1 (low) points, and is scored by the share of audited pages it passes on. Rules add up to seven category scores, and the categories are weighted differently for AEO and GEO — see the weight table in the AEO vs GEO section. If robots.txt blocks Googlebot or the AI answer bots, or cannot be fetched at all, both scores are capped at 40. Scores are graded A (90 and up), B (80+), C (70+), D (60+) and F (under 60).",
  },
  {
    q: "How long does an audit take?",
    a: "Most audits finish in 2–5 minutes. The time depends on how many pages you choose (your homepage plus 5, 10 or 20 more) and how many AI engines you ask, because each engine answers ten questions live.",
  },
  {
    q: "How often should I re-run an AEO and GEO audit?",
    a: "Run it again after you ship fixes, and after anything that can quietly undo them — a redesign, a new CMS or theme, a robots.txt or firewall change. Beyond that, a monthly or quarterly check is a sensible rhythm, because AI answers shift from run to run. Each re-run is compared with the last one: what got fixed, what newly broke and how both scores moved.",
  },
  {
    q: "Is the AEO & GEO audit free?",
    a: `No. Audits run on paid plans, from $${STARTER.price}/month for ${STARTER.credits} credits, and the cheapest audit (ChatGPT only) is ${CREDITS_PER_AUDIT} credits. The free plan's ${FREE_CREDITS} credits a month for your first ${FREE_MONTHS} months cover Google rank tracking, not audits. You can open the sample report for free to see exactly what an audit gives you before you pay.`,
  },
  {
    q: "What does an audit cost?",
    a: "45 credits for the crawl and checks, plus the engines you ask: ChatGPT, Gemini and AI Overviews add 60 each, Perplexity 120 and Claude 1,200. So ChatGPT alone is 105 credits, everything except Claude is 345, and all five engines are 1,545. At least one engine is required. A failed audit is refunded automatically.",
  },
  {
    q: "How many pages does it read?",
    a: "Your homepage plus 5, 10 or 20 more — you choose. The crawler respects robots.txt, waits between requests and reads your About, contact, FAQ, pricing and newest articles first.",
  },
  {
    q: "Can I share the report?",
    a: "Yes — download it as a PDF. Reports are private to your account.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "For AEO audits, yes: they run on paid plans, from $9/month. The free plan needs no card and covers Google rank tracking with 100 credits a month for your first 3 months. Plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.",
  },
];

const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";
const SITE = "https://freeserp.com";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function AeoGeoAuditPage() {
  const url = `${SITE}/aeo-geo-audit`;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audit Suite", item: `${SITE}/audit-suite` },
        { "@type": "ListItem", position: 3, name: "AEO & GEO Audit", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "FreeSERP AEO & GEO Audit",
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      // Paid plans only: audits are not on the free plan, so no $0 offer.
      offers: CREDIT_PLANS.map((p) => ({
        "@type": "Offer",
        name: p.label,
        price: String(p.price),
        priceCurrency: "USD",
        description: `${p.credits.toLocaleString("en-US")} credits a month, billed monthly`,
      })),
      featureList: [
        "Tests 9 AI and search crawlers against robots.txt",
        "AEO and GEO scores across 7 categories",
        "Real answers from 5 AI engines: ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews",
        "10 questions per engine",
        "Domains cited instead of you",
        "Fixes ranked by points per effort",
        "Run-to-run comparison",
        "PDF report",
      ],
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
    <div className={`cmpa-scope ${inter.className} w-full overflow-x-hidden`}>
      {schemas.map((s) => (
        <script
          key={s["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <Nav />

      <main>
        {/* ── hero: copy on the left, an AI answer citing you on the right ── */}
        <section id="top" className="cmpa-band cmpa-on-dark pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]`}>
            <div className="text-center lg:text-left">
              <a href="#measured" className="cmpa-eyebrow">
                <b>New</b>
                See the real answers AI engines give
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>

              <h1 className="cmpa-h1 mx-auto mt-7 max-w-[20ch] text-white lg:mx-0">
                AEO &amp; GEO Audit: Get Your Website{" "}
                <span className="cmpa-grad-text">Cited by AI Answers</span>
              </h1>

              <p className="cmpa-lead mx-auto mt-6 max-w-[54ch] lg:mx-0">
                An AEO &amp; GEO audit tool and AI readiness checker: FreeSERP checks whether
                ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews can read, trust and quote
                your site — scores you for AEO and GEO, asks the engines real questions to see who
                they cite, and ranks every fix by how much it moves the score.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Cta placement="hero" label="Audit my site" />
                <a
                  href={SAMPLE_REPORTS.aeo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmpa-btn cmpa-btn-lg cmpa-btn-ghost"
                >
                  View sample report
                </a>
              </div>
            </div>

            <HeroChat />
          </div>
        </section>

        <div className={`${WRAP} mt-8`}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>

        {/* ── definition + SEO / AEO / GEO table ── */}
        <section id="what" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Basics"
              name="Definition"
              title="What is a GEO audit (and an AEO audit)?"
              sub="A GEO audit checks whether AI engines like ChatGPT, Claude, Perplexity and Gemini can reach, read and trust your site — and whether they actually cite it. An AEO audit checks whether your pages can be lifted straight into an answer. FreeSERP runs both from one crawl and scores each out of 100."
            />
            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col" />
                    <th scope="col">Goal</th>
                    <th scope="col">What&rsquo;s measured</th>
                    <th scope="col">What to fix</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.name}>
                      <th scope="row">{r.name}</th>
                      <td>{r.goal}</td>
                      <td>{r.measured}</td>
                      <td>{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <DemoSection title="Block a bot, watch the score move">
          <AeoDemo />
        </DemoSection>

        {/* ── crawl access: copy beside a robots.txt read-out ── */}
        <section id="checks" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]`}>
            <div>
              <span className="cmpa-tag">
                <b>Step 1</b>
                Crawl access
              </span>
              <h2 className="cmpa-h2 mt-5">If the AI bots can&rsquo;t get in, nothing else counts</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                A built-in AI crawler access checker: GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot
                and five more AI and search crawlers are tested against your robots.txt. Block
                Googlebot or the answer bots and both scores are capped at 40 — however good the rest
                of the site is.
              </p>
              <ul className="mt-7 space-y-3">
                {CRAWL_POINTS.map((p, i) => (
                  <Point key={i}>{p}</Point>
                ))}
              </ul>
            </div>

            <div className="aeo-term">
              <div className="aeo-term-bar">
                <i />
                <i />
                <i />
                <span className="aeo-mono ml-2">yoursite.com/robots.txt</span>
                <span className="aeo-example ml-auto">Example</span>
              </div>
              <pre className="aeo-mono">
                <span className="c"># robots.txt</span>
                {"\n"}
                <span className="k">User-agent:</span> *{"\n"}
                <span className="k">Allow:</span> /{"\n\n"}
                <span className="k">User-agent:</span> PerplexityBot{"\n"}
                <span className="bad">
                  <span className="k">Disallow:</span> /
                </span>
              </pre>
              <div className="aeo-bots">
                {BOT_GROUPS.map((g) => (
                  <div key={g.name}>
                    <p>{g.name}</p>
                    {g.bots.map((b) => (
                      <span key={b.name} className={`aeo-bot${b.blocked ? " blocked" : ""}`}>
                        <i />
                        {b.name}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <div className="aeo-fixline">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#c1deff]" strokeWidth={2} />
                <span>
                  PerplexityBot is blocked on line 6. Remove the Disallow so Perplexity can read your
                  pages — and cite them.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── three tiles: can it read, lift and trust the page ── */}
        <section className="pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Step 2"
              name="On the page"
              title="Can it read it, lift the answer out, and trust who wrote it?"
              sub="Checked on every page in the audit and scored by the share of pages that pass."
            />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              <article className="cmpa-card flex flex-col p-7">
                <TileHead icon={Code2} name="Rendering & schema" weights="AEO 30% · GEO 25%" />
                <div className="aeo-code aeo-mono mt-5">
                  {"{\n  "}
                  <span className="k">&quot;@type&quot;</span>: <span className="s">&quot;Organization&quot;</span>
                  {",\n  "}
                  <span className="k">&quot;name&quot;</span>: <span className="s">&quot;Your Company&quot;</span>
                  {",\n  "}
                  <span className="k">&quot;url&quot;</span>: <span className="s">&quot;https://yoursite.com&quot;</span>
                  {",\n  "}
                  <span className="k">&quot;sameAs&quot;</span>: [ … ]{"\n}"}
                </div>
                <ul className="mt-6 space-y-3">
                  <Point>Content and links present without JavaScript</Point>
                  <Point>Valid JSON-LD — Organization, WebSite, Article, FAQ, breadcrumbs</Point>
                  <Point>Required fields checked for 9 schema types</Point>
                  <Point>
                    <InLink href={GUIDE.schema}>Schema markup for AI search: the guide</InLink>
                  </Point>
                </ul>
              </article>

              <article className="cmpa-card flex flex-col p-7">
                <TileHead icon={FileText} name="Content structure" weights="AEO 25% · GEO 10%" />
                <div className="aeo-outline mt-5">
                  <div>
                    <span className="h">H1</span>CRM for small sales teams
                  </div>
                  <div className="sub">
                    <span className="h">H2</span>What is a CRM?<span className="q">Question</span>
                  </div>
                  <div className="sub">
                    <span className="h">H2</span>How much does it cost?<span className="q">Question</span>
                  </div>
                  <div className="sub">
                    <span className="h">H2</span>Compare plans<span className="q">Table</span>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  <Point>One H1, headings in order, question-style headings</Point>
                  <Point>A direct answer in the first sentence or two, then short paragraphs</Point>
                  <Point>Lists, tables and FAQ sections</Point>
                </ul>
              </article>

              <article className="cmpa-card flex flex-col p-7">
                <TileHead icon={ShieldCheck} name="Trust & freshness" weights="GEO 35% · AEO 15%" />
                <div className="aeo-trust mt-5">
                  {["About page", "Contact details", "Named authors", "Reviews", "Updated dates", "Sitemap lastmod"].map((t) => (
                    <span key={t}>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={2.6} />
                      {t}
                    </span>
                  ))}
                  {["sameAs links", "Cited sources"].map((t) => (
                    <span key={t} className="miss">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="mt-6 space-y-3">
                  <Point>About, contact, named authors, reviews, one consistent brand name, sameAs</Point>
                  <Point>Outside sources cited, visible and declared dates, sitemap lastmod</Point>
                  <Point>Plus 11 technical basics — HTTPS to broken pages</Point>
                  <Point>
                    <InLink href={GUIDE.entity}>Why entity SEO drives AI visibility</InLink>
                  </Point>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* ── AEO vs GEO ── */}
        <section className="py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Score"
              name="AEO vs GEO"
              title="AEO vs GEO: what the audit scores"
              sub="AEO asks whether your pages can be the answer. GEO asks whether your brand is worth citing. Both need pages AI can reach, read and trust, so the same seven categories feed both scores, weighted differently."
            />

            <div className="cmpa-soft mt-12 p-5 sm:p-10">
              {/* Butterfly: AEO grows left from the category, GEO grows right.
                  The lighter bar in each row is the score that leans on it less. */}
              <div className="aeo-fly-row aeo-fly-head">
                <div className="text-right">
                  <span className="aeo-fly-name">AEO</span>
                  <span className="aeo-fly-q">Can your pages be the answer?</span>
                </div>
                <span className="aeo-fly-mid">Share of score</span>
                <div>
                  <span className="aeo-fly-name geo">GEO</span>
                  <span className="aeo-fly-q">Is your brand worth citing?</span>
                </div>
              </div>

              <div className="aeo-fly mt-6">
                {WEIGHTS.map((w) => (
                  <div key={w.name} className="aeo-fly-row">
                    <div className={`aeo-fly-side aeo${w.aeo < w.geo ? " dim" : ""}`}>
                      <i style={{ "--w": w.aeo } as React.CSSProperties} />
                      <b>{w.aeo}%</b>
                    </div>
                    <span className="aeo-fly-label">{w.name}</span>
                    <div className={`aeo-fly-side geo${w.geo < w.aeo ? " dim" : ""}`}>
                      <i style={{ "--w": w.geo } as React.CSSProperties} />
                      <b>{w.geo}%</b>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-4 border-t border-[var(--line-soft)] pt-8 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--muted)] uppercase">
                    Every rule carries a severity
                  </p>
                  <div className="aeo-sev mt-3">
                    {SEVERITY.map((s) => (
                      <div key={s.name}>
                        <span className="text-[13px] font-semibold">{s.name}</span>
                        <span className="aeo-dots" aria-label={`${s.pts} points`}>
                          {Array.from({ length: s.pts }, (_, i) => (
                            <i key={i} />
                          ))}
                        </span>
                        <span className="text-[12px] text-[var(--muted)]">
                          {s.pts} {s.pts === 1 ? "point" : "points"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[12.5px] text-[var(--muted)]">
                    Scored by the share of pages each rule passes on. Both scores are graded A to F.
                  </p>
                </div>

                <div className="aeo-cap">
                  <span className="aeo-cap-num">40</span>
                  <div>
                    <p className="text-[14.5px] font-semibold tracking-[-0.3px]">The hard ceiling</p>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[var(--body)]">
                      If robots.txt blocks Googlebot or the AI answer bots, both scores are capped at
                      40 — however good everything else is.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── measured: the question × engine matrix on a dark panel ── */}
        <section id="measured" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="cmpa-on-dark cmpa-ink-panel cmpa-panel px-5 py-12 sm:px-12 sm:py-16">
              <div className="mx-auto max-w-[66ch] text-center">
                <span className="cmpa-tag border-white/15 bg-white/[0.08] text-white/70">
                  <b>Step 3</b>
                  Measured, not predicted
                </span>
                <h2 className="cmpa-h2 mt-5">AI visibility audit: real answers from 5 AI engines</h2>
                <p className="mx-auto mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-white/60">
                  Ten real questions, written from your own homepage and About page, asked to every
                  engine you pick in your site&rsquo;s country and language, and marked answer by
                  answer.
                </p>
              </div>

              <div className="mt-10 overflow-x-auto pb-2">
                <div className="aeo-matrix mx-auto max-w-[900px]">
                  <span className="hd lbl">
                    <span className="aeo-example">Example</span>
                  </span>
                  {ENGINES.map((e) => (
                    <span key={e} className="hd">
                      {e}
                    </span>
                  ))}
                  {MATRIX.map((row) =>
                    [
                      <span key={row.q} className="lbl">
                        {row.q}
                      </span>,
                      ...row.cells.map((c, i) => (
                        <span key={`${row.q}-${i}`}>
                          <MarkIcon c={c} />
                        </span>
                      )),
                    ],
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[12.5px] text-white/65">
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "cited", pos: 1 }} /> Cited, with source position
                </span>
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "read" }} /> Read your site, cited others
                </span>
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "named" }} /> Named you, no link
                </span>
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "absent" }} /> Absent
                </span>
              </div>

              <div className="mt-10 grid items-center gap-6 border-t border-white/10 pt-8 md:grid-cols-[auto_1fr]">
                <div>
                  <div className="text-[44px] leading-none font-semibold tracking-[-1.5px]">
                    {Math.round((CITED / CELLS.length) * 100)}%
                  </div>
                  <div className="mt-2 text-[13px] text-white/55">
                    cited in {CITED} of {CELLS.length} answers
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  <span className="mr-1 text-[12.5px] text-white/55">Cited instead:</span>
                  {CITED_INSTEAD.map((c) => (
                    <span key={c.d} className="aeo-domain">
                      {c.d} <b>{c.n}×</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── which engines: crawler + what "cited" means, per engine ── */}
        <section id="engines" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Engines"
              name="Who is asked"
              title="Which AI engines does the audit check?"
              sub="Five engines are asked the same ten questions, and each one's crawlers are tested against your robots.txt."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ENGINE_DETAILS.map((e) => (
                <div key={e.name} className="cmpa-card p-7">
                  <h3 className="text-[17px] font-semibold tracking-[-0.5px]">{e.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{e.crawler}</p>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{e.cited}</p>
                </div>
              ))}
              <div className="cmpa-soft p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">Microsoft Copilot</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Not asked. Copilot gets an estimated readiness score from Bingbot&rsquo;s access and
                  the audit&rsquo;s category scores, clearly labelled an estimate rather than a
                  measured citation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── how to read the scores ── */}
        <section id="read-scores" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Report"
              name="Reading it"
              title="How to read your AEO and GEO scores"
              sub="Both scores run from 0 to 100 and are built from the same checks, weighted differently. Here is what the grades, the cap and the answer marks mean."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">Grades A to F</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {GRADES.map((g) => (
                    <span key={g.g} className="cmpa-chip">
                      <b>{g.g}</b> {g.range}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Each of the seven categories gets its own score too, so you can see which one is
                  pulling a grade down.
                </p>
              </div>
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">&ldquo;Capped at 40&rdquo;</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Your robots.txt blocks Googlebot or the AI answer bots, or can&rsquo;t be fetched at
                  all. Both scores stay at 40 or below until that is fixed, however good the rest of
                  the site is — so fix it first.
                </p>
              </div>
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">Cited, read, named or absent</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  <b>Cited</b>: the answer links to your site, with its source position.{" "}
                  <b>Read your site, cited others</b>: the engine fetched your pages while searching
                  but linked elsewhere — your content is close, not chosen.{" "}
                  <b>Named you, no link</b>: the brand is mentioned without a link.{" "}
                  <b>Absent</b>: none of these.
                </p>
              </div>
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">After you fix the top items</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Every fix in the list shows the AEO and GEO points it is worth, so you know the gain
                  before you start. Re-run the audit and the report shows what got fixed, what newly
                  broke and how both scores actually moved.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── fix first ── */}
        <section id="plan" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]`}>
            <div className="cmpa-soft order-2 p-5 sm:p-7 lg:order-1">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[14px] font-semibold">Fix first</span>
                <span className="aeo-example">Example</span>
              </div>
              <div className="grid gap-2.5">
                {FIXES.map((f, i) => (
                  <div key={f.title} className="aeo-fix">
                    <span className="rk">{i + 1}</span>
                    <div>
                      <div className="text-[15px] font-semibold tracking-[-0.3px]">{f.title}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className={`aeo-tag${f.sev === "Critical" ? " crit" : ""}`}>{f.sev}</span>
                        <span className="aeo-tag gain">{f.gain}</span>
                        <span className="aeo-tag">{f.effort}</span>
                        <span className="aeo-tag">{f.where}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="cmpa-tag">
                <b>Output</b>
                What you get back
              </span>
              <h2 className="cmpa-h2 mt-5">Every fix, ranked by what it&rsquo;s worth</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                Each failing rule is sorted by the points it adds to AEO and GEO for the effort it
                takes — so the quick, high-impact fixes rise to the top. For the wider picture, see
                our <InLink href={GUIDE.checklist}>AI search optimization checklist</InLink>.
              </p>
              <ul className="mt-7 space-y-3">
                {OUTPUT_POINTS.map((p) => (
                  <Point key={p}>{p}</Point>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <span className="cmpa-chip inline-flex items-center gap-2">
                  <History className="h-4 w-4" strokeWidth={1.9} /> Since last audit
                </span>
                <span className="cmpa-chip inline-flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" strokeWidth={1.9} /> Engine readiness
                </span>
                <span className="cmpa-chip inline-flex items-center gap-2">
                  <FileDown className="h-4 w-4" strokeWidth={1.9} /> PDF report
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── how to improve: one card per audit category it maps to ── */}
        <section id="improve" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Fixes"
              name="Improve"
              title="How to improve your GEO score"
              sub="The six changes that map most directly to what the audit scores, with the category each one feeds."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IMPROVE.map((s) => (
                <div key={s.title} className="cmpa-card flex flex-col p-7">
                  <span className="text-[12.5px] text-[var(--muted)]">{s.category}</span>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 mb-4 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                  <span className="mt-auto text-[14px]">
                    <InLink href={s.href}>{s.link} →</InLink>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── who it is for ── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Sites"
              name="Who it is for"
              title="Any site people now ask AI about"
              sub="If your customers ask ChatGPT or Google's AI Overviews before they search, the audit applies to you."
            />
            <div className="mx-auto mt-11 flex max-w-[900px] flex-wrap justify-center gap-2.5">
              {CHIPS.map((c) => (
                <span key={c} className="cmpa-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── how it works ── */}
        <section id="how" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead label="Setup" name="How it works" title="One domain in, a ranked fix list out" />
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

        {/* ── stats ── */}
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

        {/* ── benefits ── */}
        <section id="why" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Why"
              name="One platform"
              title="Built for the search that happens inside AI"
              sub="Classic SEO tools stop at the results page. This one follows the question into the answer."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="cmpa-card p-7">
                  <span className="cmpa-icon">
                    <b.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{b.text}</p>
                  {b.link && (
                    <p className="mt-3 text-[14px]">
                      <InLink href={b.link.href}>{b.link.label} →</InLink>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The shared note reads "audits needs a paid plan"; fixed here until sample-reports.ts is. */}
        <SampleReport
          {...SAMPLE_REPORTS.aeo}
          copy={{
            ...SAMPLE_REPORTS.aeo.copy,
            note: "Example data with all five AI engines asked — opens in a new tab. AEO & GEO audits need a paid plan.",
          }}
          spacing="pb-20 sm:pb-28"
        />

        {/* ── pricing ── */}
        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Choose the plan that fits"
              sub="AEO audits are on every paid plan, on one balance with rank tracking, AI visibility, site audits and keyword research. Audit counts below assume one engine (ChatGPT) per audit."
            />
            <PricingGrid
              unit="audits"
              perUnit={CREDITS_PER_AUDIT}
              freePoints={FREE_POINTS}
              paidPoints={PAID_POINTS}
            />
            <div className="cmpa-soft mt-4 flex flex-wrap items-center justify-between gap-5 px-8 py-7">
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.5px]">
                  Not sure which engines to ask?
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.55] text-[var(--body)]">
                  ChatGPT alone is 105 credits an audit, every engine except Claude is 345, and all
                  five are 1,545. Tell us how many sites you look after and we will size the balance
                  for you.
                </p>
              </div>
              <a href="mailto:support@freeserp.com" className="cmpa-btn cmpa-btn-sm cmpa-btn-ink shrink-0">
                Contact us
              </a>
            </div>
          </div>
        </section>

        <Testimonials />
        <Faq faqs={FAQS} />
      </main>

      <footer className="pb-8">
        <div className={WRAP}>
          <div className="cmpa-on-dark cmpa-ink-panel cmpa-panel px-6 py-16 text-center sm:px-12 sm:py-20">
            <LogoMark className="mx-auto h-10 w-10" />
            <h2 className="cmpa-h2 mx-auto mt-6 max-w-[18ch]">
              Find out <span className="cmpa-grad-text">what AI says about you</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              Two scores, real answers from five AI engines and a fix list ranked by impact. On
              any paid plan from $9/month.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Audit my site" />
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

/** The hero visual: an example AI answer that cites the site, with both scores. */
function HeroChat() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="aeo-chat">
        <div className="aeo-chat-inner">
          <div className="aeo-tabs">
            {ENGINES.map((e, i) => (
              <span key={e} className={i === 0 ? "on" : undefined}>
                {e}
              </span>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            <div className="aeo-q">What&rsquo;s the best CRM for a small sales team?</div>

            <div className="mt-5 flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[var(--ink)] text-white">
                <Bot className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="grid flex-1 gap-2.5 pt-1.5">
                <div className="flex items-center">
                  <span className="aeo-line" style={{ "--w": 86 } as React.CSSProperties} />
                  <span className="aeo-cite">1</span>
                </div>
                <span className="aeo-line" style={{ "--w": 94 } as React.CSSProperties} />
                <div className="flex items-center">
                  <span className="aeo-line" style={{ "--w": 70 } as React.CSSProperties} />
                  <span className="aeo-cite">2</span>
                </div>
                <span className="aeo-line" style={{ "--w": 52 } as React.CSSProperties} />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-[12px] font-semibold tracking-[0.05em] text-[var(--muted)] uppercase">
                Sources
              </span>
              <span className="aeo-example">Example</span>
            </div>
            <div className="mt-2.5 grid gap-2">
              <div className="aeo-src me">
                <span className="n">1</span>
                <span className="font-semibold">yoursite.com</span>
                <span className="aeo-pill">Cited · #1</span>
              </div>
              <div className="aeo-src">
                <span className="n">2</span>
                competitor-a.com
              </div>
              <div className="aeo-src">
                <span className="n">3</span>
                review-site.com
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Both rings hang off the card's bottom edge, clear of the answer. */}
      <div className="aeo-score hidden sm:flex -left-6 -bottom-10">
        <div className="aeo-ring" style={{ "--v": 74 } as React.CSSProperties}>
          <span>74</span>
        </div>
        <div className="text-[12px] leading-[1.3] text-[var(--muted)]">
          AEO score
          <br />
          <b className="text-[14px] text-[var(--ink)]">Grade C</b>
        </div>
      </div>
      <div className="aeo-score late hidden sm:flex -right-6 -bottom-10">
        <div className="aeo-ring" style={{ "--v": 61, "--c": "#4a8fff" } as React.CSSProperties}>
          <span>61</span>
        </div>
        <div className="text-[12px] leading-[1.3] text-[var(--muted)]">
          GEO score
          <br />
          <b className="text-[14px] text-[var(--ink)]">Grade D</b>
        </div>
      </div>
    </div>
  );
}

/** An in-body link to another FreeSERP page or guide. */
function InLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[var(--accent)] underline-offset-2 hover:underline">
      {children}
    </Link>
  );
}

function MarkIcon({ c }: { c: Cell }) {
  return (
    <span className={`aeo-mk ${c.m}`} aria-label={c.m}>
      {c.m === "cited" ? c.pos : null}
    </span>
  );
}

function TileHead({ icon: Icon, name, weights }: { icon: LucideIcon; name: string; weights: string }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="cmpa-icon">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </span>
      <span>
        <span className="block text-[17px] font-semibold tracking-[-0.5px]">{name}</span>
        <span className="block text-[12.5px] text-[var(--muted)]">{weights}</span>
      </span>
    </div>
  );
}

function SectionHead({ label, name, title, sub }: { label: string; name: string; title: string; sub?: string }) {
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
    <li className={`flex gap-2.5 text-[13.5px] leading-[1.45] ${onDark ? "text-white/70" : "text-[var(--body)]"}`}>
      <Check className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.4} />
      {children}
    </li>
  );
}

function PricingGrid({
  unit,
  perUnit,
  freePoints,
  paidPoints,
}: {
  unit: string;
  perUnit: number;
  freePoints: string[];
  paidPoints: string[];
}) {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <article className="cmpa-card flex flex-col p-7">
        <h3 className="text-[15px] font-semibold">Free</h3>
        <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">Google rank tracking only</p>
        <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
          $0<span className="ml-1 text-[14px] font-normal text-[var(--muted)]">/mo</span>
        </p>
        <p className="mt-2 text-[12.5px] text-[var(--muted)]">
          {Math.floor(100 / perUnit) > 0
            ? `100 credits — about ${Math.floor(100 / perUnit)} ${unit}`
            : `100 credits for Google rank tracking — audits need a paid plan`}
        </p>
        <Cta placement="pricing_free" label="Get started" size="sm" variant="ghost" arrow={false} className="mt-6 w-full" />
        <p className="mt-7 mb-4 text-[12.5px] font-semibold">Features included:</p>
        <ul className="space-y-3">
          {freePoints.map((p) => (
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
          <p className={`mt-1.5 text-[13.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}>{plan.who}</p>
          <p className="mt-5 text-[40px] leading-none font-semibold tracking-[-1.5px]">
            ${plan.price}
            <span className={`ml-1 text-[14px] font-normal ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}>/mo</span>
          </p>
          <p className={`mt-2 text-[12.5px] ${plan.popular ? "text-white/55" : "text-[var(--muted)]"}`}>
            {plan.credits.toLocaleString()} credits — about {Math.floor(plan.credits / perUnit).toLocaleString()} {unit}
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
            {paidPoints.map((p) => (
              <Point key={p} onDark={plan.popular}>
                {p}
              </Point>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

/** The home page's own testimonials, imported rather than invented. */
function Testimonials() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className={WRAP}>
        <SectionHead label="Use case" name="Customers" title="See why teams switch" />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="cmpa-card flex flex-col p-7">
              <div className="flex gap-1 text-[#f5a623]" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-5 mb-auto text-[15px] leading-[1.6]">{t.text}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <Image src={t.img} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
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
  );
}

function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="scroll-mt-24 pb-20 sm:pb-28">
      <div className={WRAP}>
        <SectionHead label="FAQ" name="Answers" title="Frequently asked questions" sub="Anything not answered here — support@freeserp.com." />
        <div className="mx-auto mt-12 max-w-[780px] space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="cmpa-faq cmpa-card px-6 py-1">
              <summary className="flex items-center justify-between gap-4 py-5 text-[16px] font-medium">
                {f.q}
                <ChevronDown className="cmpa-chevron h-[18px] w-[18px] shrink-0 text-[var(--muted)]" aria-hidden />
              </summary>
              <p className="pb-6 text-[15px] leading-[1.65] text-[var(--body)]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
