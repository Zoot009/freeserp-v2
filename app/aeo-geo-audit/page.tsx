import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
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
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { CREDIT_PLANS, LITE_PLAN } from "@/app/pricing/PricingPlans";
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

// Variant A of the page-optimisation handoff (current paid audit). Once a free,
// no-signup crawler check works, switch to variant B: "GEO Audit Tool & Free AI
// Crawler Checker | FreeSERP", H1 "GEO audit tool with a free AI crawler check".
const TITLE = "GEO Audit Tool & AEO Checker | AI Visibility Audit";
const DESCRIPTION =
  "Check crawler access and measure citations across up to five AI engines. Get AEO and GEO scores, see who gets cited instead and prioritize fixes.";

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

/** The four benefits under the hero, each linking to the evidence for it. */
const HERO_POINTS = [
  { text: "Two readiness scores", href: "#scores" },
  { text: "Seven scored categories", href: "#improve" },
  { text: "10 questions per selected engine (up to five)", href: "#visibility" },
  { text: "Fixes ranked by effort and impact", href: "#fixes" },
];

const ENGINES = ["ChatGPT", "Claude", "Perplexity", "Gemini", "AI Overviews"];

const BOT_GROUPS: { name: string; bots: { name: string; blocked?: boolean }[] }[] = [
  { name: "Search crawlers", bots: [{ name: "Googlebot" }, { name: "Bingbot" }] },
  {
    name: "Answer search",
    bots: [{ name: "OAI-SearchBot" }, { name: "PerplexityBot", blocked: true }, { name: "Claude-SearchBot" }],
  },
  {
    name: "Training or reuse settings",
    bots: [{ name: "GPTBot" }, { name: "ClaudeBot" }, { name: "Google-Extended (token)" }, { name: "CCBot" }],
  },
];

/** The nine rules the audit reads, by purpose — ai-crawlers.ts groups, with what each result can and can't show. */
const TOKENS = [
  {
    purpose: "Search",
    tokens: "Googlebot, Bingbot",
    means: "The search rules that apply to the page. Bingbot feeds the estimated Copilot readiness view. Access alone can't verify indexing.",
  },
  {
    purpose: "Answer search",
    tokens: "OAI-SearchBot",
    means: "ChatGPT search access, judged separately from GPTBot. You can allow search while declining training.",
  },
  {
    purpose: "Answer search",
    tokens: "Claude-SearchBot, PerplexityBot",
    means: "The matching rule for each service and path: what the file permits, not proof that the service read or cited the page.",
  },
  {
    purpose: "Model training",
    tokens: "GPTBot, ClaudeBot",
    means: "Your training preference, reported separately. Allowing it is your choice; a training-only block is not a search block.",
  },
  {
    purpose: "Reuse control",
    tokens: "Google-Extended",
    means: "A robots.txt product token with no HTTP crawler of its own. It doesn't affect Googlebot or Google Search eligibility.",
  },
  {
    purpose: "Web archive",
    tokens: "CCBot",
    means: "Common Crawl, reported separately. Blocking it isn't evidence that an answer engine failed to retrieve a page.",
  },
];

/** The exact cap trigger — aeo-audit engine/scoring/config.ts CAPS with ai-crawlers.ts severities. */
const CAP_RULE =
  "Both scores are capped at 40 when robots.txt can’t be fetched, or when it blocks Googlebot or an AI answer bot (OAI-SearchBot, PerplexityBot or Claude-SearchBot) from the homepage. A block on only some pages lowers the score without capping it, and training settings never trigger the cap.";

/** Blog guides this page links to — every slug confirmed in the live sitemap. */
const GUIDE = {
  llmsTxt: "/blog/llms-txt-explained-guide-geo-2026-freeserp",
  schema: "/blog/schema-markup-for-ai-search-2026-freeserp-guide",
  checklist: "/blog/ai-search-optimization-checklist-freeserp",
  entity: "/blog/entity-seo-missing-piece-ai-visibility-freeserp",
  aiOverviews: "/blog/how-rank-ai-overviews-freeserp-guide",
};

const CRAWL_POINTS: React.ReactNode[] = [
  "Every rule tested on every audited page, with the URL and line behind each result",
  "The matching Disallow line quoted, with a narrow change to consider if you want that access",
  "Sitemap, robots.txt reachability, cookie-redirect loops",
  <span key="llms">
    llms.txt reported separately as found, not found or couldn&rsquo;t check — an optional file, so a
    missing one never means bots are blocked. A template is included if you want one.
    <span className="mt-1 block">
      <InLink href={GUIDE.llmsTxt}>What llms.txt is →</InLink>
    </span>
  </span>,
];

/** The direct answer under the hero, and the SEO / AEO / GEO comparison. */
const COMPARE = [
  {
    name: "SEO",
    goal: "Help people find the page in search results.",
    measured: "Discovery, indexing, search queries and organic rankings.",
    fix: "Repair a broken internal link to a service page.",
  },
  {
    name: "AEO",
    goal: "Make a useful answer easy to extract.",
    measured: "Question headings, direct answers and readable steps.",
    fix: "Answer the question in the first sentence, then explain.",
  },
  {
    name: "GEO",
    goal: "Make information easier to cite and measure links.",
    measured: "Source links in sampled answers, competing sources and site checks.",
    fix: "Add first-hand evidence and retest the same questions.",
  },
];

/** Where an engine reads from and how its answer is taken: aeo-audit scoring/config.ts ENGINES and visibility/dataforseo.ts. */
const ENGINE_DETAILS = [
  {
    name: "ChatGPT",
    crawler: "OAI-SearchBot fetches pages for ChatGPT search; GPTBot collects training data.",
    cited:
      "The answer is the one the ChatGPT app gives, with the sources it shows. Cited means the answer links to your site, with the linked URL and its source position; an unlinked brand mention is counted separately.",
  },
  {
    name: "Claude",
    crawler: "Claude-SearchBot fetches pages for Claude's web search; ClaudeBot collects training data.",
    cited:
      "Asked through Anthropic's Claude model with web search turned on — a model response with search, which can differ from what the Claude app shows. Cited means the answer links to your site.",
  },
  {
    name: "Perplexity",
    crawler: "PerplexityBot fetches the pages Perplexity answers from.",
    cited:
      "Asked through Perplexity's Sonar model with web search, in your site's country and language. Cited means the answer links to your site; the cited domains and positions are listed.",
  },
  {
    name: "Gemini",
    crawler: "Googlebot crawls the site. Google-Extended is a robots.txt product token, not a separate crawler: it decides whether Gemini may train on and ground answers in the content, and doesn't affect Google Search.",
    cited:
      "The answer is the one the Gemini app gives, with the sources it shows and the answer date. Cited means the answer links to your site — separate evidence from the robots.txt result.",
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

/** How to improve each of the seven scored categories, with the evidence to check after the fix. */
const IMPROVE = [
  {
    title: "Crawl access",
    weights: "AEO 20% · GEO 20%",
    text: "Check the rule for the URL customers need. Allow the relevant search crawler only if the business wants that content discovered.",
    after: "Rerun the check. Verify the matching rule and page response independently. Keep intentional exclusions.",
    href: GUIDE.checklist,
    link: "AI search optimization checklist",
  },
  {
    title: "Rendering",
    weights: "AEO 10% · GEO 10%",
    text: "Put the main answer and essential links in accessible HTML. Avoid hiding the key answer behind an interaction.",
    after: "Compare the server response with the rendered page. Confirm critical content and real links are present.",
    href: GUIDE.checklist,
    link: "AI search optimization checklist",
  },
  {
    title: "Structured data",
    weights: "AEO 20% · GEO 15%",
    text: "Describe the real organization and applicable page type. Match names, authors, dates and profile links to visible content.",
    after: "Validate JSON-LD and check for duplicate entities. Use FAQ markup only for genuine visible FAQs. Markup doesn't guarantee a citation.",
    href: GUIDE.schema,
    link: "Schema markup for AI search",
  },
  {
    title: "Content structure",
    weights: "AEO 25% · GEO 10%",
    text: "Use a clear heading and answer the question immediately. Add a short list, table or example where it helps.",
    after: "Inspect the heading outline and confirm the first paragraph gives a useful answer on its own.",
    href: GUIDE.aiOverviews,
    link: "How to rank in AI Overviews",
  },
  {
    title: "Entity and trust",
    weights: "AEO 10% · GEO 25%",
    text: "Identify the business and authors. Link to relevant experience, sources, contact details and authorized customer evidence.",
    after: "Check consistent brand names and real authorship across the page, profile links and schema.",
    href: GUIDE.entity,
    link: "Entity SEO for AI visibility",
  },
  {
    title: "Freshness",
    weights: "AEO 5% · GEO 10%",
    text: "Update stale facts and prices. Show an honest revision date when content materially changes.",
    after: "Match visible dates, structured dates and sitemap history. Avoid automatically stamping every page with today’s date.",
    href: GUIDE.checklist,
    link: "AI search optimization checklist",
  },
  {
    title: "Technical basics",
    weights: "AEO 10% · GEO 10%",
    text: "Repair broken URLs and redirect loops. Check HTTPS, canonical selection, mobile readability and indexing directives.",
    after: "Retest the affected URLs and compare the same page set. Unresolved issues stay listed rather than reported as a blanket success.",
    href: GUIDE.checklist,
    link: "AI search optimization checklist",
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
    title: "Review the PerplexityBot block in robots.txt",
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
  "Readiness per engine, incl. Copilot — labelled “Estimated · no questions submitted”",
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
    title: "Confirm the domain and page set",
    text: "Enter your site. Pick the homepage plus 5, 10 or 20 more pages. About, contact, FAQ, pricing and your newest articles are read first, and the report lists the pages it read.",
  },
  {
    n: "02",
    title: "Select engines and review the cost",
    text: "Choose where you want to measure citations. Ten questions go to each selected engine in your site’s market and language, and the total credits are shown before you start.",
  },
  {
    n: "03",
    title: "Read the scores and answers separately",
    text: "Check the two readiness grades first. Then see where your site was linked, mentioned or absent, and which domains were cited instead, question by question.",
  },
  {
    n: "04",
    title: "Fix the highest-priority issues",
    text: "Open each affected page, apply the suggested change and re-audit. The report compares the runs: what got fixed, what newly broke and how both scores moved.",
  },
];

const STATS = [
  { value: "7", label: "scored categories" },
  { value: "5", label: "AI engines you can choose from" },
  { value: "10", label: "questions per selected engine" },
  { value: "105", label: "credits for a one-engine audit" },
];

const BENEFITS: { icon: LucideIcon; title: string; text: string; link?: { href: string; label: string } }[] = [
  {
    icon: Sparkles,
    title: "Fixes you can review",
    text: "A blocked bot comes back with the matching robots.txt line and a narrow change to consider if you want that access. A missing llms.txt comes with an optional template. Nothing is changed on your site.",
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
  "AEO & GEO audits need paid access (from 105 credits)",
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

const FAQS = [
  {
    q: "What is a GEO audit?",
    a: "A generative engine optimization audit checks how easily AI search services can access and understand your pages. FreeSERP also tests questions and shows which answers link to your site or cite another source.",
  },
  {
    q: "What is an AEO audit?",
    a: "An answer engine optimization audit checks whether people and search systems can find a clear answer on your page. It looks at headings, answer placement, page structure, readability and relevant markup.",
  },
  {
    q: "What is GEO vs AEO vs SEO?",
    a: "SEO helps people find your pages in search. AEO focuses on clear answers to specific questions. GEO studies how your content is represented and cited in generative answers. The three approaches overlap.",
  },
  {
    q: "Is GEO replacing SEO?",
    a: "No. Accessible pages, useful content and reliable sources support both. GEO adds a way to see how generative systems describe your business and which sources they cite.",
  },
  {
    q: "How much does an SEO audit typically cost?",
    a: "Cost depends on the number of pages, technical depth and whether an expert reviews the results. Compare quotes for the same scope. FreeSERP’s AEO and GEO audit starts at 105 credits. See Audit Suite for conventional SEO checks.",
  },
  {
    q: "What does AEO stand for?",
    a: "AEO stands for answer engine optimization. It means organizing content so the answer to a real question is easy to locate, understand and use.",
  },
  {
    q: "Is AEO different from SEO?",
    a: "Yes. SEO covers discovery, indexing and rankings. AEO focuses on how clearly a page answers a question. A well-structured service page can support both goals.",
  },
  {
    q: "Is ChatGPT AEO?",
    a: "No. ChatGPT is an AI assistant. AEO is a way to improve how a page answers questions. A ChatGPT citation test examines which sources appeared in a particular answer.",
  },
  {
    q: "Is the GEO audit free?",
    a: "The demo and sample report are free to explore. A full site audit with measured answers requires paid access and starts at 105 credits. You choose the engines before you run it.",
  },
  {
    q: "Does a high score guarantee AI citations?",
    a: "No. The scores measure site readiness. Citations are links observed in a sample of answers. They can vary with the engine, wording, location and date, even when your pages have not changed.",
  },
  {
    q: "Which AI crawlers does it check in robots.txt?",
    a: "Nine rules, grouped by purpose: search crawlers (Googlebot, Bingbot), answer search (OAI-SearchBot, PerplexityBot, Claude-SearchBot), model training (GPTBot, ClaudeBot), the Google-Extended product token (a reuse control with no crawler of its own) and Common Crawl's CCBot — each tested against your robots.txt on every audited page. A block is reported with the matching line. Allowing training or reuse is your choice: answer engines use separate crawlers, and blocking Google-Extended does not affect Google Search.",
  },
  {
    q: "What does answer-first content look like?",
    a: "Headings phrased the way people ask (“How much does it cost?”), with the direct answer in the first sentence or two underneath, then the detail. Short paragraphs that each make one point, lists or tables for steps and comparisons, and an FAQ section for the questions people ask most. The audit checks for one H1, headings in a logical order, question-style headings, answers placed right after the question, paragraph length, lists and tables, and FAQ content.",
  },
  {
    q: "Does schema markup help AI engines cite you?",
    a: "Structured data does not guarantee a citation, but it tells machines plainly who you are and what each page is. It should describe what is visible on the page. The audit checks that your JSON-LD parses, that your organization is defined (with sameAs links to your profiles elsewhere), that the site has WebSite schema, that articles carry Article schema, that Q&A content is marked up as FAQPage, that breadcrumbs are marked up, and that required fields are filled in across 9 schema types.",
  },
  {
    q: "What entity and trust signals does it look for?",
    a: "Whether the people and business behind the site are clearly identified: an About page that actually describes the business, easy-to-find contact details (and no placeholder ones), named authors on articles, customer reviews or testimonials, one consistent brand name, links to your profiles elsewhere declared as sameAs, and articles that link to the outside sources their claims rest on. Beyond what the audit checks, original data, specific figures and quotes from named experts all make a page more worth citing.",
  },
  {
    q: "Why do dates and freshness matter for AI answers?",
    a: "Prices, rules and best practice change, so engines that weigh freshness pass over pages that look abandoned. The audit checks that pages show a publish or update date and declare it in the page's data, that articles were updated within the last two years, that no date is set in the future, and that your sitemap carries lastmod dates that actually vary by page. Show an honest revision date when content materially changes, rather than stamping every page with today's date.",
  },
  {
    q: "Why does it check whether content works without JavaScript?",
    a: "The crawlers behind ChatGPT, Claude and Perplexity read the HTML your server sends and don't run JavaScript; Googlebot does, but later and not on every page. Text or links that only appear after scripts run are invisible to them, so they can't be quoted. The audit flags pages whose main content is empty in the raw HTML and links that only work with JavaScript.",
  },
  {
    q: "How do you measure whether AI cites my site?",
    a: "Ten questions a customer would ask are written from your homepage and About page, then put to each engine you pick — up to five: ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews — in your site's country and language. Each answer is marked cited (with the source position in that answer), read but not cited (your page was among the sources the engine retrieved), named without a link, or absent; a search with no AI Overview is recorded as such. The citation rate is answers linking to your site divided by measurable answers, and the domains cited instead are listed. Answers are asked fresh on every run.",
  },
  {
    q: "Why do AI answers change when I test prompts myself?",
    a: "AI engines rarely give the same answer twice: wording, sources and the brands they mention shift from run to run, and your own account, chat history and location can shape what you see. The audit asks each question fresh in your site's country and language rather than serving a cached answer. ChatGPT and Gemini answers are taken from the apps themselves; Claude and Perplexity are asked through their models with web search turned on, so wording can differ from what the app shows you.",
  },
  {
    q: "How is the AEO and GEO score calculated?",
    a: `Every rule carries a severity worth 8 (critical), 5 (high), 3 (medium) or 1 (low) points, and is scored by the share of audited pages it passes on. Rules add up to seven category scores, and the categories are weighted differently for AEO and GEO — see the weight table in the AEO vs GEO section. The total is rounded once. ${CAP_RULE} Scores are graded A (90 and up), B (80+), C (70+), D (60+) and F (under 60).`,
  },
  {
    q: "How long does an audit take?",
    a: "Most audits finish in 2–5 minutes. The time depends on how many pages you choose (your homepage plus 5, 10 or 20 more) and how many AI engines you ask, because each engine answers ten questions live.",
  },
  {
    q: "How often should I re-run an AEO and GEO audit?",
    a: "Run it again after you ship fixes, and after anything that can quietly undo them — a redesign, a new CMS or theme, a robots.txt or firewall change. Beyond that, a monthly or quarterly check is a sensible rhythm, because AI answers shift from run to run. Each re-run is compared with the last one: what got fixed, what newly broke and how both scores moved. To follow the same questions between audits, use the AI Rank Tracker.",
  },
  {
    q: "What does an audit cost?",
    a: "45 credits for the crawl and checks, plus the engines you ask: ChatGPT, Gemini and AI Overviews add 60 each, Perplexity 120 and Claude 1,200. So ChatGPT alone is 105 credits, Perplexity alone 165, Claude alone 1,245, everything except Claude 345, and all five engines 1,545. At least one engine is required, and paid access still needs enough credits for the engines you pick. A failed audit is refunded automatically.",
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
    a: `For AEO & GEO audits, yes: they need paid access and enough credits. The ${LITE_PLAN.label} plan's ${LITE_PLAN.credits} credits a month fall five short of the cheapest audit; ${CREDIT_PLANS[0].label} at $${CREDIT_PLANS[0].price}/month includes ${CREDIT_PLANS[0].credits.toLocaleString("en-US")}. The free plan needs no card and covers Google rank tracking with 100 credits a month for your first 3 months. Plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.`,
  },
];

const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";
const SITE = "https://freeserp.com";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function AeoGeoAuditPage() {
  const url = `${SITE}/aeo-geo-audit`;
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
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Audit Suite", item: `${SITE}/audit-suite` },
          { "@type": "ListItem", position: 3, name: "AEO & GEO Audit", item: url },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: "FreeSERP AEO & GEO Audit",
        description: DESCRIPTION,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url,
        publisher: { "@id": `${SITE}/#organization` },
        // Paid access only, so no $0 offer — a demo or sample report never makes the audit free.
        offers: CREDIT_PLANS.map((p) => ({
          "@type": "Offer",
          name: p.label,
          price: String(p.price),
          priceCurrency: "USD",
          description: `${p.credits.toLocaleString("en-US")} credits a month, billed monthly`,
        })),
        featureList: [
          "Tests 9 search, answer and training robots.txt rules",
          "AEO and GEO readiness scores across 7 categories",
          "10 questions per selected engine, up to five: ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews",
          "Domains cited instead of you",
          "Fixes ranked by estimated impact and effort",
          "Run-to-run comparison",
          "PDF report",
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: "How to run an AEO and GEO audit",
        step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text, url: `${url}#step-${i + 1}` })),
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
    <div className={`cmpa-scope ${inter.className} w-full overflow-x-hidden`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Nav />

      <main>
        {/* ── hero: copy on the left, an AI answer citing you on the right ── */}
        <section id="top" className="cmpa-band cmpa-on-dark pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]`}>
            <div className="text-center lg:text-left">
              <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-white/70">
                <ol className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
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
                    AEO &amp; GEO Audit
                  </li>
                </ol>
              </nav>

              <a href="#visibility" className="cmpa-eyebrow">
                <b>New</b>
                See the real answers AI engines give
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>

              <h1 className="cmpa-h1 mx-auto mt-7 max-w-[20ch] text-white lg:mx-0">
                GEO audit tool for <span className="cmpa-grad-text">AI visibility and AEO</span>
              </h1>

              <p className="cmpa-lead mx-auto mt-6 max-w-[54ch] lg:mx-0">
                Can AI search reach your pages? Do its answers link to you? Our AEO and GEO audit
                checks crawler access, tests 10 questions per selected engine, shows who gets cited
                instead and ranks fixes by impact and effort.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Cta placement="hero" label="Run a paid audit" />
                <a
                  href={SAMPLE_REPORTS.aeo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmpa-btn cmpa-btn-lg cmpa-btn-ghost"
                >
                  View sample report
                </a>
              </div>
              <p className="mt-4 text-[13px] text-white/60">
                Paid access required. You choose up to five engines before you run it; one engine
                starts at {CREDITS_PER_AUDIT} credits.
              </p>
            </div>

            <HeroChat />
          </div>
        </section>

        <div className={`${WRAP} mt-8`}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_POINTS.map((p) => (
              <a
                key={p.text}
                href={p.href}
                className="flex items-start gap-2.5 rounded-[14px] border border-[#eaeaea] bg-white px-4 py-3.5 text-[14px] leading-[1.4] font-medium hover:border-[var(--accent)]"
              >
                <Check className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.6} />
                {p.text}
              </a>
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
              sub="A GEO (generative engine optimization) audit checks how accessible your pages are to AI search and samples which sites get cited. An AEO (answer engine optimization) audit checks how clearly your pages answer real questions. FreeSERP reports both scores separately — readiness scores from the site checks, and the links actually observed in sampled answers."
            />
            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Approach</th>
                    <th scope="col">Goal</th>
                    <th scope="col">Evidence to inspect</th>
                    <th scope="col">Example action</th>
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
            <p className="mx-auto mt-6 max-w-[72ch] text-center text-[14.5px] leading-[1.6] text-[var(--body)]">
              GEO complements SEO rather than replacing it: a page has to be discoverable before it can be
              cited. AEO is narrower — how clearly one page answers one question. ChatGPT, Gemini and the
              others are engines you measure, not optimization methods.
            </p>
          </div>
        </section>

        <DemoSection
          title="Try the AEO and GEO checker"
          sub="An example that changes a simulated robots.txt file. Toggle crawlers with a pointer or keyboard; Reset restores the sample."
        >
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
              <h2 className="cmpa-h2 mt-5">AI crawler access checker: what can reach this page?</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                Nine crawler and product rules are tested against your robots.txt for every audited
                page, with the URL and line behind each result. Robots rules are one part of
                readiness: an allowed rule doesn&rsquo;t prove a page was fetched or cited.
              </p>
              <p className="mt-4 max-w-[52ch] text-[14.5px] leading-[1.6] text-[var(--body)]">{CAP_RULE}</p>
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
                  PerplexityBot is blocked for every page by the rule on line 6. If you want Perplexity
                  to be able to read these pages, narrow or remove that rule, then re-run the check.
                  FreeSERP never edits your file.
                </span>
              </div>
            </div>
          </div>
          <div className={`${WRAP} mt-12`}>
            <div className="cmpa-table-scroll">
              <table className="cmpa-table">
                <caption className="sr-only">The nine robots.txt rules the audit checks, by purpose</caption>
                <thead>
                  <tr>
                    <th scope="col">Purpose</th>
                    <th scope="col">Token or control</th>
                    <th scope="col">What the result means</th>
                  </tr>
                </thead>
                <tbody>
                  {TOKENS.map((t) => (
                    <tr key={t.tokens}>
                      <th scope="row">{t.purpose}</th>
                      <td>{t.tokens}</td>
                      <td>{t.means}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[var(--muted)]">
              Optional llms.txt is reported on its own line as found, not found or couldn&rsquo;t check,
              with the file URL. Creating one doesn&rsquo;t promise citations. Review any robots.txt
              change before you apply it.
            </p>
          </div>
        </section>

        {/* ── three tiles: can it read, lift and trust the page ── */}
        <section className="pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Step 2"
              name="On the page"
              title="Can AI read and use your page content?"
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
        <section id="scores" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Score"
              name="AEO vs GEO"
              title="AEO vs GEO: what the audit scores"
              sub="Use the AI readiness checker to see where your pages need work. The AEO checker highlights answer structure. The GEO score gives more weight to entity and trust signals. The same seven categories feed both, weighted differently, and the measured citation rate is reported beside the scores, never inside them."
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
                    Scored by the share of audited pages each rule passes on. The total is rounded once
                    and graded A ≥90, B ≥80, C ≥70, D ≥60, F below 60.
                  </p>
                </div>

                <div className="aeo-cap">
                  <span className="aeo-cap-num">40</span>
                  <div>
                    <p className="text-[14.5px] font-semibold tracking-[-0.3px]">The hard ceiling</p>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[var(--body)]">
                      {CAP_RULE} The report shows the rule that triggered it and the uncapped scores.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── measured: the question × engine matrix on a dark panel ── */}
        <section id="visibility" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="cmpa-on-dark cmpa-ink-panel cmpa-panel px-5 py-12 sm:px-12 sm:py-16">
              <div className="mx-auto max-w-[66ch] text-center">
                <span className="cmpa-tag border-white/15 bg-white/[0.08] text-white/70">
                  <b>Step 3</b>
                  Measured, not predicted
                </span>
                <h2 className="cmpa-h2 mt-5">AI visibility audit: what the answers show</h2>
                <p className="mx-auto mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-white/60">
                  Ten questions per selected engine — up to five engines — written from your own
                  homepage and About page, asked in your site&rsquo;s country and language, and marked
                  by what each answer actually shows. Five example questions are shown here.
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
                  <MarkIcon c={{ m: "cited", pos: 1 }} /> Cited, with its source position in that answer
                </span>
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "read" }} /> Read your site, cited others (your page was in its sources)
                </span>
                <span className="flex items-center gap-2">
                  <MarkIcon c={{ m: "named" }} /> Named without a link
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
                    linked in {CITED} of {CELLS.length} measured example answers
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  <span className="mr-1 text-[12.5px] text-white/55">Cited instead (distinct answers):</span>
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
              sub="Up to five engines — the ones you select — are asked the same ten questions, and each one's crawlers are tested against your robots.txt. Each engine is reached differently, with its own limits."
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
                  Estimated · no questions submitted. Copilot gets a readiness estimate from
                  Bingbot&rsquo;s access and the audit&rsquo;s category scores. It is left out of
                  measured citation totals and engine charges.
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
                  {CAP_RULE} The report names the rule that triggered it and shows the uncapped scores.
                </p>
              </div>
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">Cited, read, named or absent</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  <b>Cited</b>: the answer links to your site, with its source position in that
                  answer. <b>Read your site, cited others</b>: your page was among the sources the
                  engine retrieved, but the answer linked elsewhere. <b>Named without a link</b>: the
                  brand is mentioned without a link. <b>Absent</b>: none of these. A search with no AI
                  Overview, or an engine that couldn&rsquo;t be reached, is recorded separately and
                  never counted as absent.
                </p>
              </div>
              <div className="cmpa-card p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">After you fix the top items</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Every fix shows an estimate of the AEO and GEO points it is worth. Estimates overlap,
                  so they don&rsquo;t add up, and a higher score doesn&rsquo;t predict a new citation.
                  Re-run the audit and the report shows what got fixed, what newly broke and how both
                  scores actually moved.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── fix first ── */}
        <section id="fixes" className="scroll-mt-24 pb-20 sm:pb-28">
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
                        <span className="aeo-tag gain">est. {f.gain}</span>
                        <span className="aeo-tag">{f.effort}</span>
                        <span className="aeo-tag">{f.where}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-[1.55] text-[var(--body)]">
                <b className="font-semibold">Example fix card:</b> &ldquo;Two blog articles have no visible
                author. Add a real byline linked to an author profile and keep the article markup
                consistent. Re-run the check on both pages.&rdquo; The estimated effect is shown separately.
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <span className="cmpa-tag">
                <b>Output</b>
                What you get back
              </span>
              <h2 className="cmpa-h2 mt-5">Every fix, ranked by estimated impact and effort</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                Each failing rule is sorted by the estimated points it adds to AEO and GEO, divided by
                its effort (low 1, medium 2, high 4); ties go to the higher severity, then the rule
                failing on more pages. Each fix shows its affected pages, severity and effort. For
                the wider picture, see our{" "}
                <InLink href={GUIDE.checklist}>AI search optimization checklist</InLink>.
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
              title="How to improve your AEO and GEO scores"
              sub="One practical action for each of the seven scored categories, and the evidence to check afterwards. A better tool score is not the same as a change in real AI answers — re-run the measured questions to see those."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IMPROVE.map((s) => (
                <div key={s.title} className="cmpa-card flex flex-col p-7">
                  <span className="text-[12.5px] text-[var(--muted)]">{s.weights}</span>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                  <p className="mt-3 mb-4 text-[13.5px] leading-[1.55] text-[var(--muted)]">
                    <b className="font-semibold text-[var(--ink)]">After the fix:</b> {s.after}
                  </p>
                  <span className="mt-auto text-[14px]">
                    <InLink href={s.href}>{s.link} →</InLink>
                  </span>
                </div>
              ))}
              <div className="cmpa-soft flex flex-col p-7">
                <span className="text-[12.5px] text-[var(--muted)]">Optional tip</span>
                <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.5px]">An llms.txt file</h3>
                <p className="mt-2 mb-4 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  A short Markdown file at your site&rsquo;s root that says what the site is and links its
                  key pages. Few engines read it yet, so treat it as a cheap extra, not a route to
                  citations.
                </p>
                <span className="mt-auto text-[14px]">
                  <InLink href={GUIDE.llmsTxt}>llms.txt explained →</InLink>
                </span>
              </div>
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
            <SectionHead label="Setup" name="How it works" title="How to run an AEO and GEO audit" />
            <div className="cmpa-steps mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <div key={s.n} id={`step-${i + 1}`} className="cmpa-card flex scroll-mt-24 flex-col p-7">
                  <span className="cmpa-step-n">{s.n}</span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-[72ch] text-center text-[14.5px] leading-[1.6] text-[var(--body)]">
              Re-audits compare like with like — the same engines, market and page scope — so recheck
              after fixes, major site changes or periodically. Between audits, follow the same questions
              with the <InLink href="/ai-rank-tracker">AI Rank Tracker</InLink>.
            </p>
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
          id="sample"
          downloadOpensReport
          copy={{
            ...SAMPLE_REPORTS.aeo.copy,
            download: "Open report to download PDF",
            note: "Illustrative data for a fictional retailer, Brightpeak Outdoor, with all five AI engines asked — a different example from the demo and the hero. Opens in a new tab. AEO & GEO audits need paid access.",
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
              sub={`AEO & GEO audits are on every paid plan, on one balance with rank tracking, AI visibility, site audits and keyword research, and paid access still needs enough credits. Audit counts below assume one engine (ChatGPT) per audit. ${LITE_PLAN.label}'s ${LITE_PLAN.credits} credits a month fall five short of a one-engine audit.`}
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
                  One standard engine (ChatGPT, Gemini or AI Overviews) is 105 credits an audit,
                  Perplexity alone 165, Claude alone 1,245, four engines without Claude 345 and all
                  five 1,545 — so a 500-credit balance covers one four-engine audit, not a five-engine
                  one. Tell us how many sites you look after and we will size the balance for you.
                </p>
              </div>
              <a href="mailto:support@freeserp.com" className="cmpa-btn cmpa-btn-sm cmpa-btn-ink shrink-0">
                Contact us
              </a>
            </div>
          </div>
        </section>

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
              Two readiness scores, measured answers from up to five AI engines and a fix list
              ranked by estimated impact and effort. Paid access required; audits start at{" "}
              {CREDITS_PER_AUDIT} credits.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Run a paid audit" />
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
                <span className="font-semibold">yoursite.com/crm-guide</span>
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
            <p className="mt-3 text-[11.5px] leading-[1.45] text-[var(--muted)]">
              Illustrative answer for a fictional CRM. &ldquo;Cited · #1&rdquo; means this answer listed
              your page as its first source; a position applies to that one answer only.
            </p>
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
