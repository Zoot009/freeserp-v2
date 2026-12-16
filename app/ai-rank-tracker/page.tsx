import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  Download,
  Globe,
  Layers,
  Link2,
  ListTree,
  MessageSquareText,
  Quote,
  Search,
  Target,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { CREDIT_PLANS } from "@/app/pricing/PricingPlans";
import { Cta } from "./Cta";
import { PlatformMark, type PlatformId } from "./PlatformMarks";
import { SignupPopup } from "./SignupPopup";
import "./ads.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import { AiAnswerDemo } from "@/components/demos/AiAnswerDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /ai-rank-tracker — the paid-acquisition landing page for the AI Prompt
 * Tracker, told platform by platform.
 *
 * The third page in the ad family. /tracking-suite sells the four rank trackers
 * together and gives AI one block of four bullets; /audit-suite sells the audit
 * and research tools. This one takes the AI tracker on its own and spends the
 * page on the thing those two have no room for: what FreeSERP actually does on
 * ChatGPT, Claude, Gemini and Perplexity, and where the four genuinely differ.
 *
 * Those differences are not decoration. They come from
 * freeserp-backend-v2/src/modules/llm-tracker/llmPlatform.adapter.ts, where each
 * capability was measured against the live API — ChatGPT and Gemini are read
 * from the products' own output, Claude and Perplexity are answered through
 * their APIs on a requested model with the answering version recorded, Gemini
 * takes no country, and an answer costs 35 credits on Claude, 10 on Perplexity
 * and 5 on the rest (credits/catalog.ts). A landing page that flattened all that into "we track four AI
 * platforms" would be selling something the product does not do.
 *
 * The whole page lives in this one file: copy and layout together, so a change
 * to a headline and the section it sits in is one edit in one place. The only
 * pieces outside are ./ads.css (Next needs CSS in a .css file), ./PlatformMarks
 * (four long SVG paths) and the two client islands, ./Cta and ./SignupPopup.
 *
 * It is otherwise a pure server component: no hooks, no state, no hydration.
 * The FAQ is a native <details> and the page ships as static HTML, which is
 * what keeps LCP low on a cold paid click.
 *
 * It renders inside the root layout, so Google Ads conversion tracking (gtag
 * AW-), GA4, GTM and first-party UTM capture are all inherited — no tag setup
 * needed for a new campaign beyond pointing the ad at this URL.
 */

// Inter, scoped to this page — the same typeface as /audit-suite, whose
// typographic system this page shares. The rest of the marketing site is
// Archivo.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Starter is the lowest *monthly* plan; Lite ($12/year) is cheaper, so the
// title names Starter rather than claiming "from $9/mo".
const TITLE = "AI Rank Tracker & AI Visibility Tracker | Starter $9/mo";
const DESCRIPTION =
  "Track brand mentions and citations in ChatGPT, Claude, Gemini and Perplexity. Read saved answers and research the searches behind them. Starter is $9/mo.";

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI rank tracker",
    "AI visibility tracker",
    "AI visibility tracking",
    "AI visibility tools",
    "LLM rank tracker",
    "ChatGPT rank tracker",
    "track brand mentions in AI",
    "AI search monitoring",
    "AI brand mentions",
    "AI citation tracking",
    "AI share of voice",
    "Perplexity rank tracking",
    "Gemini brand visibility",
    "Claude brand monitoring",
  ],
  alternates: { canonical: "/ai-rank-tracker" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/ai-rank-tracker",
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
  return withSeoMeta("/ai-rank-tracker", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT — everything a marketer edits between campaigns lives in this block.

   Every claim has to be true of the product. The platform capabilities come
   from llmPlatform.adapter.ts, the metrics from llmMetrics.ts, the limits from
   llmPrompt.routes.ts, the credit costs from the backend's credits/catalog.ts,
   and the prices from CREDIT_PLANS, imported rather than restated so this page
   can never quote a figure checkout does not honour.
   ══════════════════════════════════════════════════════════════════════════ */

type Shot = { src: string; width: number; height: number; alt: string };

/**
 * The screenshot comes from freeserp-dummy-pages — static pages that wear the
 * product's own stylesheet (freeserp-frontend-v2/app/dashboard.css, included
 * verbatim) and carry invented data. It is pixel-identical to the dashboard;
 * the figures in it are not measurements, and nothing on this page presents
 * them as any customer's results.
 *
 * Captured at 2× from the frame the page declares in its own class (.r8x5 is
 * 1600×1000). The page is the crop, so there is nothing to trim.
 */
const HERO_SHOT: Shot = {
  src: "/shots/ai-tracker.png",
  width: 3200,
  height: 2000,
  alt: "Example AI visibility dashboard from a demo workspace with invented data: one brand's prompts tracked across ChatGPT, Claude, Gemini and Perplexity, with mention rate, cited rate, prominence and schedule on every prompt and platform",
};

/** The four things the tracker gives you, each linking to where the page explains it. */
const HERO_POINTS = [
  { text: "4 AI assistants", href: "#platforms" },
  { text: "Mentions, links and first mention", href: "#metrics" },
  { text: "1–5 samples per prompt and engine", href: "#setup" },
  { text: "5–35 credits per answer", href: "#cost" },
];

interface Platform {
  id: PlatformId;
  /** Panel tint and mark colour — each platform's own, not one repeated accent. */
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
 * The four platforms, one panel each.
 *
 * Order follows the dashboard's own AI Platforms nav — ChatGPT, Claude, Gemini,
 * Perplexity — so a visitor who signs up finds the same four in the same order.
 */
const PLATFORMS: Platform[] = [
  {
    id: "chat_gpt",
    tint: "#f1f2f0",
    dot: "#0d0d0d",
    name: "ChatGPT",
    kicker: "The one they ask first",
    title: "Track brand mentions in ChatGPT answers",
    body: "Open each saved response to see the first mention, linked domains and which competitors appeared. FreeSERP reads ChatGPT's product output with web search turned on, and records the run date, market and the model ChatGPT reports when it reports one. A signed-in person may still see a different answer, so a saved answer is a sample, not a replay.",
    points: [
      "Product output with web search on, not an API re-creation",
      "Country targeting on any prompt",
      "Answer text, sources and searches saved, when ChatGPT exposes them",
      "5 credits an answer — one question sampled three times costs 15",
    ],
    spec: [
      { k: "Answer comes from", v: "The ChatGPT product" },
      { k: "Model", v: "Recorded per run" },
      { k: "Country targeting", v: "Yes" },
      { k: "Cost", v: "5 credits an answer" },
    ],
  },
  {
    id: "claude",
    tint: "#f8efe9",
    dot: "#d97757",
    name: "Claude",
    kicker: "The considered second opinion",
    title: "Saved answers, with the model version recorded",
    body: "Claude answers through Anthropic's API with web search turned on. FreeSERP requests claude-haiku-4-5 and records the exact version that answered, so a model change shows up in your history instead of hiding in it. A steady model still can't make two answers identical — that's why each run takes several samples.",
    points: [
      "Requested model and answering version recorded separately",
      "Web search on, and country targeting supported",
      "Linked sources parsed out of every answer",
      "35 credits an answer — 105 for three samples",
    ],
    spec: [
      { k: "Answer comes from", v: "Claude API, web search on" },
      { k: "Model", v: "claude-haiku-4-5 requested; version recorded" },
      { k: "Country targeting", v: "Yes" },
      { k: "Cost", v: "35 credits an answer" },
    ],
  },
  {
    id: "gemini",
    tint: "#e9eefd",
    dot: "#4a7dfc",
    name: "Gemini",
    kicker: "The one sitting next to Google",
    title: "Read from the product, with global results",
    body: "FreeSERP reads Gemini's product output the same way it reads ChatGPT's, with the model recorded per run. One limit: Gemini results are global in FreeSERP — a country can't be set — so keep that in mind before comparing it with a market-specific result on another assistant. Gemini is not Google AI Overviews or AI Mode.",
    points: [
      "Product output, model recorded per run",
      "Gemini results are global in FreeSERP",
      "Scored on the same metrics as every other platform",
      "5 credits an answer — 15 for three samples",
    ],
    spec: [
      { k: "Answer comes from", v: "The Gemini product" },
      { k: "Model", v: "Recorded per run" },
      { k: "Country targeting", v: "Not supported" },
      { k: "Cost", v: "5 credits an answer" },
    ],
  },
  {
    id: "perplexity",
    tint: "#e4f0f1",
    dot: "#20808d",
    name: "Perplexity",
    kicker: "The source-first one",
    title: "Sonar retrieves sources before it answers",
    body: "FreeSERP asks Perplexity's Sonar model through its API, which searches the web before answering. The sources it returns are kept in order with their full URLs. When an answer comes back without a usable source, it's saved with that status — a missing link is not the same as a failed measurement.",
    points: [
      "Sonar retrieval through the API",
      "Full source URLs kept in order; each domain counted once per answer",
      "Country targeting on any prompt",
      "10 credits an answer — 30 for three samples",
    ],
    spec: [
      { k: "Answer comes from", v: "Perplexity Sonar via API" },
      { k: "Model", v: "sonar requested; version recorded" },
      { k: "Country targeting", v: "Yes" },
      { k: "Cost", v: "10 credits an answer" },
    ],
  },
];

/** The same four, as one table — the comparison the blocks above cannot make. */
const COMPARISON: {
  id: PlatformId;
  name: string;
  source: string;
  model: string;
  geo: boolean;
  geoNote: string;
  credits: string;
}[] = [
  {
    id: "chat_gpt",
    name: "ChatGPT",
    source: "Product output",
    model: "Recorded per run",
    geo: true,
    geoNote: "Yes",
    credits: "5 credits",
  },
  {
    id: "claude",
    name: "Claude",
    source: "API, web search on",
    model: "claude-haiku-4-5 requested",
    geo: true,
    geoNote: "Yes",
    credits: "35 credits",
  },
  {
    id: "gemini",
    name: "Gemini",
    source: "Product output",
    model: "Recorded per run",
    geo: false,
    geoNote: "Global only",
    credits: "5 credits",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    source: "Sonar retrieval via API",
    model: "sonar requested",
    geo: true,
    geoNote: "Yes",
    credits: "10 credits",
  },
];

/** What a run measures — llmMetrics.ts, with the denominator stated for each. */
const METRICS = [
  {
    icon: Target,
    title: "Mention rate",
    text: "Completed answers that name your brand or an approved alias ÷ completed answers, counted once per answer. Example: 3 of 5 = 60%. A failed or timed-out answer is left out and shown separately, never counted as zero visibility.",
  },
  {
    icon: Link2,
    title: "Citation rate",
    text: "Completed answers that link to your domain ÷ completed answers; a repeated link still counts once. Example: 2 of 5 = 40%. It's kept independent of mention rate: an answer can name you without a link, or link without naming you.",
  },
  {
    icon: BarChart3,
    title: "Prominence",
    text: "Where your first mention lands: its character position ÷ the answer's length, from 0 to 1. Early is under 0.34, mid under 0.67, late after; answers that don't mention you are left out. It's not a Google-style rank, and not the same as list order.",
  },
  {
    icon: Quote,
    title: "Share of voice",
    text: "How many answers named each competitor you listed, beside your own count, in the same answers. Your rivals, counted in the answers you paid for — not an outside leaderboard.",
  },
  {
    icon: Search,
    title: "Fan-out queries",
    text: "The searches the assistant ran to build its answer, when the provider exposes them; otherwise they're marked unavailable. Take one into keyword research to see the demand behind it.",
  },
  {
    icon: MessageSquareText,
    title: "The answer itself",
    text: "Every answer is stored in full, with your brand highlighted, the sources it linked listed in order, and the time, engine and model recorded beside it.",
  },
];

/** Buyer questions by stage. Branded ones are kept apart: naming the brand changes the answer. */
const PROMPT_GROUPS = [
  { name: "Discovery", chips: ["best waterproof rain jacket for hiking", "[category] for beginners", "top 5 [category] in 2026"] },
  { name: "Comparison", chips: ["alternatives to [competitor]", "[brand A] vs [brand B]", "who should I use for [service]"] },
  { name: "Purchase", chips: ["cheapest CRM for a small team", "recommend a [product] under $100"] },
  { name: "Branded — track separately", chips: ["is [brand] any good", "what do people say about [brand]"] },
];

const STEPS = [
  {
    n: "01",
    title: "Add your brand",
    text: "Name, one domain, and up to 25 aliases and 25 competitors. Terms too generic to prove anything are reported back and left out of the score, so an ordinary word your name is spelled with never counts as a mention.",
  },
  {
    n: "02",
    title: "Write the prompts",
    text: "The questions your buyers actually ask, up to 500 characters each and up to 250 per brand. Paste a whole list at once rather than adding them one at a time.",
  },
  {
    n: "03",
    title: "Pick assistants and samples",
    text: "Any of the four assistants, per prompt, and 1 to 5 answers each run — three by default. More samples give a steadier rate; fewer cost less. Use the cost table above to price it.",
  },
  {
    n: "04",
    title: "Set a cadence",
    text: "Manual, daily, every three days, weekly or monthly. Weekly suits most prompts, because AI answers drift slowly enough that daily mostly buys noise. Every scheduled run costs its credits again.",
  },
];

const STATS = [
  { value: "4", label: "AI assistants, one dashboard" },
  { value: "1–5", label: "samples per prompt and engine" },
  { value: "250", label: "prompts per brand" },
  { value: "$9", label: "Starter, billed monthly: 500 credits — e.g. 33 runs of one ChatGPT prompt at three samples" },
];

const BENEFITS = [
  {
    icon: Layers,
    title: "A dashboard view per assistant",
    text: "Inside the dashboard, the brand view answers 'how is this brand doing'. The assistant view answers the other one — how am I doing on Claude — across every brand you track, in one table.",
  },
  {
    icon: Clock,
    title: "Runs without you",
    text: "Give a prompt a cadence — weekly suits most — and it re-runs itself. Movement lands in the dashboard, so you can see whether a change you shipped moved the numbers.",
  },
  {
    icon: Globe,
    title: "Per-market answers",
    text: "Pin a prompt to a country on ChatGPT, Claude and Perplexity, and see how the answer changes between the markets you sell in.",
  },
  {
    icon: ListTree,
    title: "Read the actual answer",
    text: "Every stored answer is there in full, with your brand marked up in it, so you can see the sentence you were named in rather than a number claiming you were.",
  },
  {
    icon: Download,
    title: "CSV export",
    text: "Export the tables as CSV, so the numbers live in your reporting stack rather than behind our login.",
  },
  {
    icon: Wallet,
    title: "One balance, every tool",
    text: "On any paid plan, the same credits run Google, Maps and YouTube rank tracking, site audits and keyword research. No tool is reserved for a higher tier.",
  },
];

/**
 * The loop after a low score. Every step is a FreeSERP tool, so the page links
 * the tracker to the three that turn a gap into a fix.
 */
const FIX_STEPS = [
  {
    n: "01",
    title: "Inspect the gap",
    text: "Open the saved answer for the prompt. If the assistant exposed the searches behind it, research one for demand and intent; if it didn't, enter the query yourself.",
    href: "/keyword-research",
    cta: "Keyword research",
  },
  {
    n: "02",
    title: "Compare the sources",
    text: "Check whether your own page answers the same question as the pages that were linked. The AEO & GEO audit checks crawler access and answer readiness; its cost is shown before it runs.",
    href: "/aeo-geo-audit",
    cta: "AEO & GEO audit",
  },
  {
    n: "03",
    title: "Improve the page",
    text: "Run the specific URL through the on-page audit and fix what it finds. Add original tests, methods and limits only if you really have them — never invent product evidence.",
    href: "/page-audit",
    cta: "On-page audit",
  },
  {
    n: "04",
    title: "Re-run and compare",
    text: "Run the same prompt with the same engine, market, aliases and samples, then compare the dated runs. One run moving isn't proof that a change worked.",
    href: "#setup",
    cta: "How runs work",
  },
];

/** What kind of low visibility it is decides the next step. */
const DIAGNOSE = [
  { k: "Not mentioned", v: "Check the aliases and whether the prompt fits what you sell, then work through the steps below." },
  { k: "Named, but not linked", v: "Compare the sources the answer linked with your own page (step 2)." },
  { k: "Mentioned late", v: "Read the competing recommendations that came before you." },
  { k: "No answer or failed", v: "Retry — a failed measurement isn't a loss." },
];

/** Who the tracker is for. White-label reporting is deliberately not claimed. */
const AUDIENCES = [
  {
    title: "Brands",
    text: "See whether you make the product shortlist when buyers ask an assistant, and which competitors are named instead.",
  },
  {
    title: "SEO teams",
    text: "See the searches an assistant ran, the page to improve and the comparison after a re-run — next to Google, Maps and YouTube rank tracking on one credit balance.",
  },
  {
    title: "Agencies",
    text: "A brand per client with its own prompts and competitors, and CSV export for client reporting.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "Manual checks and rank history",
  "100 credits a month for your first 3 months",
  "No credit card required",
];

const PAID_POINTS = [
  "All four AI assistants",
  "Mentions, citations, prominence",
  "Recurring runs on a cadence",
  "CSV export",
  "Cancel anytime",
];

/** Credits an answer — backend credits/catalog.ts. */
const ENGINE_COST = { chatgpt: 5, gemini: 5, perplexity: 10, claude: 35 };
const STARTER = CREDIT_PLANS[0];
/** One prompt, priced per engine mix, and how many three-sample runs Starter's credits cover. */
const COST_ROWS = [
  { name: "ChatGPT or Gemini alone", one: ENGINE_COST.chatgpt },
  { name: "Perplexity alone", one: ENGINE_COST.perplexity },
  { name: "Claude alone", one: ENGINE_COST.claude },
  { name: "All four assistants", one: ENGINE_COST.chatgpt + ENGINE_COST.gemini + ENGINE_COST.perplexity + ENGINE_COST.claude },
  { name: "All except Claude", one: ENGINE_COST.chatgpt + ENGINE_COST.gemini + ENGINE_COST.perplexity },
].map((r) => ({ ...r, three: r.one * 3, runs: Math.floor(STARTER.credits / (r.one * 3)), left: STARTER.credits % (r.one * 3) }));

/**
 * A vendor-authored price snapshot. Each row was checked on PRICES_CHECKED
 * against the vendor's page or a public software listing; rows that couldn't
 * be confirmed say "Check current price". Recheck before each update.
 */
const PRICES_CHECKED = "December 15, 2026";
const TOOLS: { name: string; href?: string; price: string; unit: string; caveat: string }[] = [
  {
    name: "FreeSERP",
    href: "/pricing",
    price: `$${STARTER.price}/mo billed monthly`,
    unit: `${STARTER.label} · ${STARTER.credits} credits`,
    caveat: `Also $${STARTER.annual * 12}/year billed annually. An AI answer uses 5–35 credits, so 500 credits is up to 100 answers.`,
  },
  {
    name: "ZipTie",
    href: "https://ziptie.dev/pricing",
    price: "Check current price",
    unit: "Plans by AI search checks",
    caveat: "Published figures conflict; price varies by engines, prompts, check frequency and billing.",
  },
  { name: "Otterly", href: "https://otterly.ai/pricing", price: "$29/mo", unit: "Lite", caveat: "Prompt count depends on how many engines you choose." },
  {
    name: "LLMrefs",
    href: "https://llmrefs.com",
    price: "Check current price",
    unit: "All in One",
    caveat: "Only secondary listings found; confirm with the vendor.",
  },
  {
    name: "RankMonster",
    href: "https://www.capterra.com/p/10042277/RankMonster/",
    price: "$87/mo",
    unit: "Foundation Monster",
    caveat: "50 tracked ChatGPT searches; broader engine coverage on other plans (public listing).",
  },
  {
    name: "SE Visible",
    href: "https://visible.seranking.com/pricing/",
    price: "From $99/mo",
    unit: "Basic · 200 prompts",
    caveat: "Distinguish any annual discount from the monthly price.",
  },
  {
    name: "Peec AI",
    href: "https://www.peec.ai/pricing",
    price: "$95/mo",
    unit: "Starter · 50 prompts",
    caveat: "Three AI models included; extra models cost more.",
  },
  {
    name: "Semrush",
    href: "https://www.semrush.com/kb/1493-ai-visibility-toolkit",
    price: "$99/mo per domain",
    unit: "AI Visibility Toolkit",
    caveat: "Count your domains and any extra prompts before comparing with a shared credit plan.",
  },
  {
    name: "Ahrefs",
    href: "https://ahrefs.com/pricing",
    price: "$199/mo per index",
    unit: "Brand Radar AI",
    caveat: "Priced per AI platform index; check what else your setup needs.",
  },
  {
    name: "Pagelens",
    price: "$299/mo",
    unit: "Launch",
    caveat: "100 prompts and a content package (public listings); confirm with the vendor.",
  },
];

const FAQS = [
  {
    q: "What does the AI Rank Tracker actually do?",
    a: "It asks AI assistants the questions your buyers ask, on a schedule, and records what comes back. For every prompt you get the share of completed answers that named your brand, the share that linked to your site, where your first mention appeared, which competitors were named alongside you, and the full text of every answer it collected.",
  },
  {
    q: "Is there a ChatGPT tracker?",
    a: "Yes. FreeSERP records ChatGPT answers to the questions you choose. You can see how often an answer names your brand, links to your domain or mentions a competitor.",
  },
  {
    q: "How do I check my ChatGPT stats?",
    a: "For brand visibility, open your tracked brand, select ChatGPT and choose a prompt and date range. Review mentions and citations, then open the answers. FreeSERP does not show personal ChatGPT account usage.",
  },
  {
    q: "How much does AI visibility tracking cost?",
    a: "ChatGPT and Gemini use 5 credits per answer, Perplexity uses 10 and Claude uses 35. Running one question three times on all four costs 165 credits. Compare current plans and billing periods in the pricing table.",
  },
  {
    q: "Is there a free AI rank tracker?",
    a: "You can explore the interactive demo and sample report at no cost. Scheduled AI tracking requires paid access. The free Google rank tracking trial does not include scheduled AI answers.",
  },
  {
    q: "Do you track Google AI Overviews or AI Mode?",
    a: "This tracker covers four assistants. Use the Google rank tracker for AI Overview presence and links or the AEO and GEO audit for a snapshot. AI Mode tracking is not currently available here.",
  },
  {
    q: "Can I track a particular country?",
    a: "FreeSERP supports market selection for ChatGPT, Claude and Perplexity. Gemini tracking is global. Keep that difference in mind when comparing platforms.",
  },
  {
    q: "How do I track brand mentions in AI?",
    a: "Add your brand name, domain, aliases and competitors. Enter questions your buyers ask, choose the assistants and set a schedule. Compare the completed answers for each question over time.",
  },
  {
    q: "How is AI rank tracking different from Google rankings?",
    a: "A search rank is a result’s position for a query. AI monitoring checks whether an answer mentions your brand, links to your site and where the first mention appears. There is no single permanent AI position.",
  },
  {
    q: "What’s the difference between a mention and a citation?",
    a: "A mention names your brand. A citation links to your website. An answer can do both, either one or neither. Open the response to see the words and the source links behind each count.",
  },
  {
    q: "How often should I run a prompt?",
    a: "Weekly is a useful starting point. Keep the same questions and settings. Use multiple samples when you need a steadier view. Review the estimated credits before increasing frequency.",
  },
  {
    q: "What are GEO and AEO, and what does this tracker measure?",
    a: "Answer engine optimization (AEO) is about making answers easier to extract from your pages. Generative engine optimization (GEO) studies how your brand is represented and cited in generative answers. This tracker reports what it observes: mentions, links, where the first mention appears, which competitors are named, and the searches behind an answer when the assistant exposes them.",
  },
  {
    q: "How do AI assistants decide which brands to mention?",
    a: "No one outside can see a model's reasoning, and the tracker doesn't claim to. What it shows is the observable outside: the searches the assistant ran when they're exposed, the sources it linked and whether your brand was named — so you can see where you dropped out of an answer.",
  },
  {
    q: "Why these platforms?",
    a: "ChatGPT, Claude, Gemini and Perplexity are four widely used assistants, each reached in a documented way: ChatGPT and Gemini are read from their product output, while Claude and Perplexity are answered through their APIs with web search, with the answering model version recorded. The platform table lists each method's limits.",
  },
  {
    q: "How do I get my brand into AI answers?",
    a: "Start from a saved answer. If the assistant names you but links to someone else's page — say, a competitor's rain-jacket test — compare that page with yours, cover the same question with evidence you really have, and re-run the prompt. If you're not named at all, check your aliases and whether the prompt fits what you sell. Keep the basics right too: the same brand facts everywhere, structured data on key pages and AI crawlers allowed in. The AEO & GEO audit checks crawler access and schema.",
  },
  {
    q: "How will I know it's working?",
    a: "Compare like with like: the same prompts, engines, market, aliases and number of samples, across dated runs. Each run collects several answers per prompt, so a change is a change in a rate rather than one answer — but the next answer can still differ, and a single run moving isn't proof that a change worked. The answering model is recorded, so a model change shows up in the history.",
  },
  {
    q: "Why does my AI rank change when I check again?",
    a: "Because the assistants do not answer the same question the same way twice: they sample with temperature, and the sources they retrieve shift. A single answer is one roll of the dice. That is why every run collects up to five answers per prompt and platform and reports a rate, and why the answering model is recorded with each answer.",
  },
  {
    q: "Why use a tracker instead of asking ChatGPT myself?",
    a: "Because these models do not answer identically twice, and your own account and history can shape what you see. Ask once by hand and you learn what one answer said, on one platform, with no history behind it. The tracker asks each prompt up to five times per platform, on a schedule, stores every answer, and turns them into a mention rate you can compare with last week's and with your competitors'.",
  },
];

const SITE = "https://freeserp.com";

/** The page column. 1139px, matching /audit-suite. */
const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function AiRankTrackerPage() {
  const url = `${SITE}/ai-rank-tracker`;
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
          { "@type": "ListItem", position: 2, name: "Rank Tracking Tools", item: `${SITE}/rank-tracking-tools` },
          { "@type": "ListItem", position: 3, name: "AI Rank Tracker", item: url },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "FreeSERP AI Rank Tracker",
        description: DESCRIPTION,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url,
        publisher: { "@id": `${SITE}/#organization` },
        // Monthly prices from CREDIT_PLANS, labelled as monthly. No $0 offer: the
        // Free plan doesn't include AI tracking, and the demo isn't the product.
        offers: CREDIT_PLANS.map((plan) => ({
          "@type": "Offer",
          name: `${plan.label} (monthly)`,
          url: `${SITE}/pricing`,
          price: String(plan.price),
          priceCurrency: "USD",
          description: `${plan.credits.toLocaleString("en-US")} credits a month, billed monthly`,
        })),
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
    <div className={`airt-scope ${inter.className} w-full overflow-x-hidden`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Nav />

      <main>
        {/* ── hero ─────────────────────────────────────────────────────────
            A full-bleed near-black band with the screenshot hanging off the
            bottom of it. The band is what makes this campaign visually its own
            page next to /audit-suite, and it lets the one product shot — a
            light dashboard — sit at the centre of the frame with real contrast
            behind it rather than white on white. */}
        <section
          id="top"
          className="airt-band airt-on-dark pt-28 pb-[190px] sm:pt-36 sm:pb-[240px]"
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
                  <Link href="/rank-tracking-tools" className="hover:text-white hover:underline">
                    Rank Tracking Tools
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="text-white">
                  AI Rank Tracker
                </li>
              </ol>
            </nav>
            <a
              href="#coverage"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/8 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-white/72 transition-colors hover:border-white/30"
            >
              <span className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white uppercase">
                New
              </span>
              Compare the four assistants
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            <h1 className="airt-h1 mx-auto mt-7 max-w-[19ch] text-white">
              AI rank tracker for ChatGPT, Claude, Gemini and Perplexity
            </h1>

            <p className="airt-lead mx-auto mt-6 max-w-[62ch]">
              See which AI answers mention your brand, link to your site or recommend a
              competitor. Open saved answers and explore the searches behind them when
              available.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Cta placement="hero" label="Set up paid tracking" />
              <a href="#demo" className="airt-btn airt-btn-lg airt-btn-ghost">
                Try the demo
              </a>
              <a
                href={SAMPLE_REPORTS.ai.href}
                target="_blank"
                rel="noopener noreferrer"
                className="airt-btn airt-btn-lg airt-btn-ghost"
              >
                View sample report
              </a>
            </div>

            {/* The four marks, named. On an AI page the logos are the product
                claim, so they are stated once at full size here rather than
                scrolled past in a strip. */}
            <ul className="mt-11 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {PLATFORMS.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-2.5 text-[15px] font-medium text-white/80"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white text-[var(--ink)]">
                    <PlatformMark id={p.id} size={17} />
                  </span>
                  {p.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The screenshot straddles the band and the canvas. `relative` is load
            bearing: the band above is positioned, and a static sibling would
            paint underneath it. */}
        <div className={`${WRAP} relative z-10 -mt-[150px] sm:-mt-[190px]`}>
          <Shot
            src={HERO_SHOT.src}
            alt={HERO_SHOT.alt}
            width={HERO_SHOT.width}
            height={HERO_SHOT.height}
            sizes="(max-width: 1180px) 100vw, 1075px"
            label="app.freeserp.com/dashboard/ai-prompt-tracker"
            priority
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
          <p className="mx-auto mt-4 max-w-[70ch] text-center text-[13px] text-[var(--muted)]">
            Example AI visibility dashboard from a demo workspace with invented data — not a customer
            account. Open a prompt to inspect saved answers, linked sources and competing brands.
            Several samples per prompt show how often you&rsquo;re named: a frequency, not a fixed
            position.
          </p>
        </div>

        <DemoSection
          title="AI rank tracking demo: see who gets mentioned and cited"
          sub="Illustrative data. Use the tabs to inspect a sample answer."
        >
          <AiAnswerDemo tracker />
        </DemoSection>

        {/* ── the four platforms ────────────────────────────────────────────
            The centre of the page. Copy on the left, the capability spec on the
            right, one tinted panel per platform in that platform's own colour —
            because the four are genuinely different, and a page that painted
            them all the same blue would be implying they behave the same. */}
        <section id="platforms" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Platforms"
              name="The platforms"
              title="Compare AI rank tracking across four assistants"
              sub="Each assistant is reached a different way — product output or API — with its own country support and cost per answer. Once an answer is in, all four are scored the same way."
            />
          </div>

          <div className={`${WRAP} mt-14 space-y-5`}>
            {PLATFORMS.map((p) => (
              <article
                key={p.id}
                id={p.id.replace("_", "-")}
                className="airt-plat scroll-mt-24 p-7 sm:p-10"
                style={
                  { "--tint": p.tint, "--dot": p.dot } as React.CSSProperties
                }
              >
                <div className="grid gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="airt-plat-mark">
                        <PlatformMark id={p.id} size={26} />
                      </span>
                      <div>
                        <h3 className="text-[21px] font-semibold tracking-[-0.6px]">{p.name} rank tracker</h3>
                        <p className="text-[13.5px] text-[var(--muted)]">{p.kicker}</p>
                      </div>
                    </div>

                    <h4 className="airt-h3 mt-7">{p.title}</h4>
                    <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-[var(--body)]">
                      {p.body}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {p.points.map((pt) => (
                        <Point key={pt}>{pt}</Point>
                      ))}
                    </ul>
                  </div>

                  <dl className="airt-spec self-start">
                    {p.spec.map((row) => (
                      <div key={row.k}>
                        <dt>{row.k}</dt>
                        <dd>{row.v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── comparison ───────────────────────────────────────────────────
            Four panels can each be honest and still leave the comparison
            unmade. This is the answer to "so which one do I turn on", on one
            screen. */}
        <section id="coverage" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="Side by side"
              title="AI assistant coverage and cost per answer"
              sub="Collection method, model record, country targeting and price for each assistant in FreeSERP."
            />

            <div className="airt-table-scroll mt-12">
              <table className="airt-table">
                <thead>
                  <tr>
                    <th scope="col">Assistant</th>
                    <th scope="col">Collection method</th>
                    <th scope="col">Model</th>
                    <th scope="col">Country</th>
                    <th scope="col">Price per answer</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.id}>
                      <th scope="row">
                        <span className="flex items-center gap-2.5">
                          <PlatformMark id={row.id} size={17} />
                          {row.name}
                        </span>
                      </th>
                      <td>{row.source}</td>
                      <td>{row.model}</td>
                      <td className={row.geo ? "airt-yes" : "airt-no"}>{row.geoNote}</td>
                      <td>{row.credits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-center text-[13px] text-[var(--muted)]">
              Web search is turned on where the integration allows it; Perplexity&rsquo;s Sonar
              retrieves by design.
            </p>
            <div className="mx-auto mt-6 grid max-w-[900px] gap-3 md:grid-cols-2">
              <div className="airt-soft p-5 text-[14px] leading-[1.6] text-[var(--body)]">
                <b className="font-semibold text-[var(--ink)]">Google AI Overviews, today:</b> not a
                selectable engine here. Use the <Link href="/rank-tracker" className="font-medium text-[var(--accent)] underline-offset-2 hover:underline">Google rank tracker</Link>{" "}
                for AI Overview presence and links per keyword, or the{" "}
                <Link href="/aeo-geo-audit" className="font-medium text-[var(--accent)] underline-offset-2 hover:underline">AEO &amp; GEO audit</Link>{" "}
                for a one-time sample of answers.
              </div>
              <div className="airt-soft p-5 text-[14px] leading-[1.6] text-[var(--body)]">
                <b className="font-semibold text-[var(--ink)]">AI Mode, today:</b> AI Mode tracking is
                unavailable. A Gemini answer, a search result or an AI Overview is never reported as an
                AI Mode result.
              </div>
            </div>
          </div>
        </section>

        {/* ── what a run costs ─────────────────────────────────────────── */}
        <section id="cost" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Cost"
              name="Per run"
              title="What a run costs"
              sub="Credits per run = each prompt's selected assistant costs × its samples. One question on all four assistants at three samples is (5 + 5 + 10 + 35) × 3 = 165 credits for 12 answers."
            />
            <div className="airt-table-scroll mt-12">
              <table className="airt-table">
                <thead>
                  <tr>
                    <th scope="col">One prompt</th>
                    <th scope="col">One sample each</th>
                    <th scope="col">Three samples each</th>
                    <th scope="col">Runs on {STARTER.credits} credits, three samples</th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ROWS.map((r) => (
                    <tr key={r.name}>
                      <th scope="row">{r.name}</th>
                      <td>{r.one} credits</td>
                      <td>{r.three} credits</td>
                      <td>
                        {r.runs} runs · {r.left} left
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-4 max-w-[72ch] text-center text-[13.5px] leading-[1.6] text-[var(--muted)]">
              Weekly example: one prompt on all four assistants at three samples uses 660 credits over four
              runs, or 825 over five — more than a 500-credit balance. Fewer samples or fewer assistants
              bring it down; your selections are never changed for you.
            </p>
          </div>
        </section>

        {/* ── what a run measures ───────────────────────────────────────── */}
        <section id="metrics" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Metrics"
              name="What you get back"
              title="AI visibility metrics: mentions, citations, prominence, share of voice"
              sub="The same metrics on every assistant, each with its own denominator. Rates use completed answers only, so a failed response is never counted as zero visibility. Five answers can only give 0, 20, 40, 60, 80 or 100%; longer windows pool more answers."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {METRICS.map((m) => (
                <div key={m.title} className="airt-card p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--surface)]">
                    <m.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{m.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── prompt shapes ────────────────────────────────────────────── */}
        <section id="prompts" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Prompts"
              name="What to track"
              title="Which prompts to track"
              sub="Not keywords — buyer questions, at each stage of a purchase. Keep branded prompts separate: naming your brand in the question changes the answer."
            />
            <div className="mx-auto mt-11 grid max-w-[900px] gap-6 sm:grid-cols-2">
              {PROMPT_GROUPS.map((g) => (
                <div key={g.name}>
                  <p className="text-[13px] font-semibold text-[var(--muted)]">{g.name}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {g.chips.map((c) => (
                      <span key={c} className="airt-chip">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── how it works ─────────────────────────────────────────────── */}
        <section id="setup" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Setup"
              name="How it works"
              title="How to track brand mentions in AI"
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.n} className="airt-card flex flex-col p-7">
                  <span className="text-[13px] font-semibold text-[var(--accent)]">{s.n}</span>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── the fix loop ─────────────────────────────────────────────── */}
        <section id="improve" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Next"
              name="After a low score"
              title="How to improve low AI visibility"
              sub="First work out which problem you have, then follow the matching step. Each step is a FreeSERP tool on the same credit balance; any extra cost is shown before it runs."
            />

            <dl className="mx-auto mt-10 grid max-w-[900px] gap-3 sm:grid-cols-2">
              {DIAGNOSE.map((x) => (
                <div key={x.k} className="airt-soft p-5">
                  <dt className="text-[14.5px] font-semibold">{x.k}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.55] text-[var(--body)]">{x.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FIX_STEPS.map((s) => (
                <div key={s.n} className="airt-card flex flex-col p-7">
                  <span className="text-[13px] font-semibold text-[var(--accent)]">{s.n}</span>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 mb-6 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                  <a
                    href={s.href}
                    className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent)]"
                  >
                    {s.cta}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-[72ch] text-center text-[14px] leading-[1.6] text-[var(--muted)]">
              Worked example (hypothetical): a buyer asks &ldquo;Which waterproof jackets work for a week of
              hiking?&rdquo; The assistant names Northpeak but links to a competitor&rsquo;s rain test. That&rsquo;s
              a mention and no citation — so compare the linked page with yours, then re-run the same prompt.
            </p>
          </div>
        </section>

        {/* ── stats ────────────────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <div className="airt-on-dark airt-panel airt-ink grid grid-cols-2 gap-y-10 px-8 py-12 text-white sm:px-12 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-[40px] leading-none font-semibold tracking-[-1.5px] sm:text-[52px]">
                    {s.value}
                  </div>
                  <div className="mx-auto mt-3 max-w-[24ch] text-[13.5px] leading-[1.45] text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-[14px]">
              <a href="#cost" className="font-semibold text-[var(--accent)]">
                Estimate my cost →
              </a>
            </p>
          </div>
        </section>

        {/* ── benefits ─────────────────────────────────────────────────── */}
        <section id="why" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Why"
              name="One platform"
              title="AI visibility tracking features"
              sub="Automated monitoring re-asks the same questions on a schedule. A one-off AEO & GEO audit samples answers once, and Google rank tracking measures positions in search results. This is the monitoring."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="airt-card p-7">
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

        {/* ── who it's for ─────────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead label="Who" name="Who it's for" title="Who the AI rank tracker is for" />

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {AUDIENCES.map((a) => (
                <div key={a.title} className="airt-card p-7">
                  <h3 className="text-[17px] font-semibold tracking-[-0.5px]">{a.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── pricing ──────────────────────────────────────────────────────
            Prices come from CREDIT_PLANS. An answer is 5 credits on two of the
            four platforms, so a balance ÷ 5 is roughly that many answers — the same
            arithmetic the credit catalog uses. */}
        <section id="compare" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="Other tools"
              title="AI visibility tools compared"
              sub={`A vendor-authored price snapshot, checked ${PRICES_CHECKED}, in USD. These are different bundles — compare the unit, not just the price — and check each source before you buy.`}
            />
            <div className="airt-table-scroll mt-12">
              <table className="airt-table">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Listed price</th>
                    <th scope="col">Offer or unit</th>
                    <th scope="col">Buyer caveat</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOLS.map((t) => (
                    <tr key={t.name}>
                      <th scope="row">
                        {t.href ? (
                          <a
                            href={t.href}
                            {...(t.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                            className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
                          >
                            {t.name}
                          </a>
                        ) : (
                          t.name
                        )}
                      </th>
                      <td>{t.price}</td>
                      <td>{t.unit}</td>
                      <td>{t.caveat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-4 max-w-[72ch] text-center text-[13px] leading-[1.6] text-[var(--muted)]">
              FreeSERP publishes this table and is one of the tools in it. No tool is &ldquo;cheapest&rdquo;
              for every workload.
            </p>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Choose the plan that fits"
              sub="AI visibility tracking is on paid plans, billed monthly below, with rank tracking, audits and keyword research on the same balance. Free covers Google rank tracking only; annual billing is on the pricing page."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <article className="airt-card flex flex-col p-7">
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
                  className={`relative flex flex-col p-7 ${plan.popular ? "airt-panel airt-popular text-white" : "airt-card"}`}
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
                    {plan.credits.toLocaleString()} credits — up to{" "}
                    {Math.floor(plan.credits / 5).toLocaleString()} answers at 5 credits (ChatGPT or Gemini)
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
                question they leave behind — more so here than anywhere, because
                a run multiplies prompts by platforms by samples. */}
            <div className="airt-soft mt-4 flex flex-wrap items-center justify-between gap-5 px-8 py-7">
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.5px]">
                  Not sure how many answers you need?
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.55] text-[var(--body)]">
                  A run is each prompt&rsquo;s assistant costs × its samples. Price yours with the cost
                  table, or tell us how many prompts you want to watch, on which assistants and how
                  often, and we will size the balance for you.
                </p>
              </div>
              <span className="flex shrink-0 flex-wrap gap-2.5">
                <a href="#cost" className="airt-btn airt-btn-sm airt-btn-ghost">
                  Estimate my cost
                </a>
                <a href="mailto:support@freeserp.com" className="airt-btn airt-btn-sm airt-btn-ink">
                  Contact us
                </a>
              </span>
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
                <details key={f.q} className="airt-faq airt-card px-6 py-1">
                  <summary className="flex items-center justify-between gap-4 py-5 text-[16px] font-medium">
                    {f.q}
                    <ChevronDown
                      className="airt-chevron h-[18px] w-[18px] shrink-0 text-[var(--muted)]"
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
          <div className="airt-on-dark airt-panel airt-ink px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            <LogoMark className="mx-auto h-10 w-10" />
            <h2 className="airt-h2 mx-auto mt-6 max-w-[17ch]">
              See how AI answers describe your brand
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              ChatGPT, Claude, Gemini and Perplexity on one credit balance — Starter is $9/month,
              billed monthly — and every answer stored so you can read it for yourself.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Set up paid tracking" />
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
      <span className="airt-tag">
        <b>{label}</b>
        {name}
      </span>
      <h2 className="airt-h2 mt-5">{title}</h2>
      {sub && <p className="airt-lead mx-auto mt-4 max-w-[58ch]">{sub}</p>}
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
    <div className="airt-shot-bar">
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
    <div className="airt-shot">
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
