import type { Metadata } from "next";
import Image from "next/image";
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
  Star,
  Target,
  Wallet,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { TESTIMONIALS } from "@/components/home/data";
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
 * their APIs on a pinned model, Gemini refuses country targeting outright, and
 * Claude costs about six times an answer, which is why it is 35 credits,
 * Perplexity 10 and the rest 5. A landing page that flattened all that into "we track four AI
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

const baseMetadata: Metadata = {
  title: "AI Rank Tracker & AI Visibility Tracker from $9/mo | FreeSERP",
  description:
    "AI rank tracker for ChatGPT, Claude, Gemini and Perplexity. See mention rate, citations, share of voice and the fan-out queries behind each answer. From $9/month.",
  keywords: [
    "AI rank tracker",
    "AI visibility tracker",
    "LLM rank tracking",
    "ChatGPT rank tracker",
    "generative engine optimization",
    "GEO",
    "answer engine optimization",
    "AEO",
    "AI brand mentions",
    "AI citation tracking",
    "AI share of voice",
    "Perplexity rank tracking",
    "Gemini brand visibility",
    "Claude brand monitoring",
  ],
  alternates: { canonical: "/ai-rank-tracker" },
  openGraph: {
    title: "AI Rank Tracker & AI Visibility Tracker from $9/mo | FreeSERP",
    description:
      "AI rank tracker for ChatGPT, Claude, Gemini and Perplexity. See mention rate, citations, share of voice and the fan-out queries behind each answer. From $9/month.",
    url: "/ai-rank-tracker",
    siteName: "FreeSERP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Rank Tracker & AI Visibility Tracker from $9/mo | FreeSERP",
    description:
      "AI rank tracker for ChatGPT, Claude, Gemini and Perplexity. See mention rate, citations, share of voice and the fan-out queries behind each answer. From $9/month.",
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
  alt: "FreeSERP AI Prompt Tracker: the brand Patagonia with multiple prompts tracked across ChatGPT, Claude, Gemini and Perplexity, an 83% average mention rate and 70% cited as a source, and a mention rate, cited rate, prominence and schedule on every prompt and platform",
};

/** What the hero screenshot is actually showing, said in four lines. */
const HERO_POINTS = [
  "ChatGPT, Claude, Gemini and Perplexity",
  "Mention rate, citations and prominence",
  "Up to 5 answers a prompt, so it is a rate",
  "5 credits an answer, 10 on Perplexity, 35 on Claude",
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
    title: "The answer the product actually gave",
    body: "FreeSERP reads ChatGPT's own output rather than re-creating an answer through a raw model call. What gets scored is what a person asking that question would have been shown — with web search forced on, so you are measuring AI search rather than the model's memory of its training data.",
    points: [
      "Real product output, not an API re-creation",
      "Web search forced on, so answers are retrieved and not remembered",
      "Country targeting on any prompt",
      "Answers keep a link back, so you can reproduce what it said",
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
    title: "Pinned to one model, so history means something",
    body: "Claude answers through its API with web search turned on, on a version we pin deliberately. A bare model name auto-selects whatever is latest, which silently moves your numbers mid-history — this way a change in the chart is a change in your visibility, not a model that moved underneath it.",
    points: [
      "Pinned model version, so runs stay comparable over time",
      "Web search forced on, and country targeting supported",
      "Linked sources parsed out of every answer",
      "35 credits an answer — priced on what it really costs",
    ],
    spec: [
      { k: "Answer comes from", v: "Claude API, web search on" },
      { k: "Model", v: "claude-haiku-4-5, pinned" },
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
    title: "Read straight from the product, same as ChatGPT",
    body: "Gemini is where a Google search increasingly ends, and FreeSERP reads its product output the same way it reads ChatGPT's. One honest limit, measured against the live API rather than assumed: Gemini rejects country targeting outright, so its answers are global — every other platform here can be pinned to a market.",
    points: [
      "Real product output on Gemini 2.5 Flash",
      "Global answers — Gemini will not accept a country",
      "Scored on exactly the same metrics as every other platform",
      "5 credits an answer",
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
    kicker: "The one that always cites",
    title: "A search product, so every answer arrives with sources",
    body: "Perplexity retrieves before it answers, every single time — there is no web search to switch on, because it is the whole product. That makes it the cleanest read you have on whether your pages are being used as a source rather than merely recalled, which is a different problem with a different fix.",
    points: [
      "Retrieves on every answer — there is nothing to force",
      "Sources on every answer, resolved down to the domain",
      "Country targeting on any prompt",
      "10 credits an answer",
    ],
    spec: [
      { k: "Answer comes from", v: "Perplexity Sonar, live retrieval" },
      { k: "Model", v: "sonar, pinned" },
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
    model: "claude-haiku-4-5",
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
    source: "Sonar, always retrieves",
    model: "sonar",
    geo: true,
    geoNote: "Yes",
    credits: "10 credits",
  },
];

/** What a run measures, once the answers are in. */
const METRICS = [
  {
    icon: Target,
    title: "Mention rate",
    text: "How many of the run's answers named you. A rate, not a tick — these platforms answer with temperature, so a single answer flips run to run and only a rate is a measurement.",
  },
  {
    icon: Link2,
    title: "Citation rate",
    text: "How often you were used as a linked source. Tracked apart from a mention and never merged into it: being named is awareness, being cited is a link, and the two take different work.",
  },
  {
    icon: BarChart3,
    title: "Prominence",
    text: "How early in the answer your first mention lands, as a percentage of the way through. It is the closest thing AI search has to a rank position, and it works on every platform.",
  },
  {
    icon: Quote,
    title: "Share of voice",
    text: "Which of the competitors you listed turned up in the same answer, and how often. Not a leaderboard you cannot verify — your rivals, counted in the answers you paid for.",
  },
  {
    icon: Search,
    title: "Fan-out queries",
    text: "The searches the assistant actually ran to build its answer. Almost nobody surfaces these, and they are the most directly actionable thing on the page: those are the terms to go and rank for, and the questions your next page should answer.",
  },
  {
    icon: MessageSquareText,
    title: "The answer itself",
    text: "Every answer is stored, with your brand highlighted in the text, the sources it linked listed out, and the model that produced it recorded beside it.",
  },
];

/** The shapes of prompt that AI visibility is actually won and lost on. */
const CHIPS = [
  "best waterproof rain jacket",
  "patagonia vs arc'teryx",
  "alternatives to [competitor]",
  "cheapest CRM for a small team",
  "is [brand] any good",
  "who should I use for [service]",
  "top 5 [category] in 2026",
  "[category] for beginners",
  "what do people say about [brand]",
  "recommend a [product] under $100",
];

const STEPS = [
  {
    n: "01",
    title: "Add your brand",
    text: "Name, domain, and up to 25 aliases and 25 competitors. Terms too generic to prove anything are reported back and left out of the score, so an ordinary word your name is spelled with never counts as a mention.",
  },
  {
    n: "02",
    title: "Write the prompts",
    text: "The questions your buyers actually type, up to 500 characters each and up to 250 per brand. Paste a whole list at once rather than adding them one at a time.",
  },
  {
    n: "03",
    title: "Pick platforms and samples",
    text: "Any of the platforms, per prompt, and 1 to 5 answers each run — three by default. More samples is a steadier rate; fewer is a cheaper one.",
  },
  {
    n: "04",
    title: "Set a cadence",
    text: "Daily, every three days, weekly or monthly — or leave it manual and run it yourself. Weekly is what we recommend, because AI answers drift slowly enough that daily mostly buys noise.",
  },
];

const STATS = [
  { value: "All", label: "AI platforms, one dashboard" },
  { value: "5", label: "answers a prompt, every run" },
  { value: "250", label: "prompts per brand" },
  { value: "$9", label: "a month for 500 credits" },
];

const BENEFITS = [
  {
    icon: Layers,
    title: "A page per platform",
    text: "The brand view answers 'how is this brand doing'. The platform view answers the other one — how am I doing on Claude — across every brand you track, in one table.",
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
    title: "Export anything",
    text: "CSV export on the tables, so the numbers live in your reporting stack rather than behind our login.",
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
    title: "Find the searches you are missing",
    text: "Open the fan-out queries behind the answers you were left out of. Those are the searches the assistant ran, so research them for volume, difficulty and intent.",
    href: "/keyword-research",
    cta: "Keyword research",
  },
  {
    n: "02",
    title: "Audit the pages that should be cited",
    text: "Put the pages that ought to be the source through the AEO & GEO audit: whether AI crawlers can reach them, whether the schema is there, and whether AI answers cite you.",
    href: "/aeo-geo-audit",
    cta: "AEO & GEO audit",
  },
  {
    n: "03",
    title: "Fix the page",
    text: "Run the page through the on-page audit and work down the list: title, headings, schema, speed and mobile, each failure explained with what to fix first.",
    href: "/page-audit",
    cta: "On-page audit",
  },
  {
    n: "04",
    title: "Re-run the prompts and compare",
    text: "Run the same prompts again, or let the cadence do it, and compare mention rate, citation rate and prominence with the run before the change.",
    href: "#how",
    cta: "How runs work",
  },
];

/** Who the tracker is for. White-label reporting is deliberately not claimed. */
const AUDIENCES = [
  {
    title: "Brands",
    text: "See whether you make the shortlist when buyers ask an assistant, and whether PR, reviews and new pages move your mention and citation rates.",
  },
  {
    title: "SEO teams",
    text: "AI visibility next to Google, Maps and YouTube rank tracking, site audits and keyword research, all on one credit balance.",
  },
  {
    title: "Agencies",
    text: "A brand per client with its own prompts and competitors, the platform view across every brand you track, and CSV export for client reporting.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "Manual checks and rank history",
  "100 credits a month for your first 3 months",
  "No credit card required",
];

const PAID_POINTS = [
  "All four AI platforms",
  "Mentions, citations, prominence",
  "Recurring runs on a cadence",
  "CSV export",
  "Cancel anytime",
];

const FAQS = [
  {
    q: "What does the AI Rank Tracker actually do?",
    a: "It measures your AI visibility. It asks the AI assistants the questions your buyers ask, on a schedule, and scores what comes back. For every prompt you get the share of answers that named your brand, the share that linked to you as a source, how early in the answer you appeared, which competitors were named alongside you, and the full text of every answer it collected.",
  },
  {
    q: "What are GEO and AEO, and why do they matter in 2026?",
    a: "Generative engine optimization (GEO) and answer engine optimization (AEO) are two names for the same job: getting your brand named, and ideally linked, inside the answers AI assistants write. They matter because more and more research that used to happen across a page of search results now happens inside a single answer. If that answer recommends a handful of brands and you are not one of them, you were never on the shortlist. You cannot improve that without measuring it first, which is what this tracker is for.",
  },
  {
    q: "How do AI assistants decide which brands to mention?",
    a: "Broadly in three steps. They retrieve: the assistant searches the web and can only use pages it is able to reach and read. They weigh trust: whether what your site says about you matches what other sources say, and whether those sources look credible. Then they name: only a few brands make it into the final answer. The tracker shows you the outside of that process — the searches the assistant ran, the sources it linked and whether you made the list — so you can tell which step you are dropping out at.",
  },
  {
    q: "Why these platforms?",
    a: "ChatGPT, Claude, Gemini and Perplexity are where AI answers are actually being read, and each is reached in the way that gives the truest result: ChatGPT and Gemini are read from their own product output, while Claude and Perplexity are answered through their APIs on a pinned model version with web search on.",
  },
  {
    q: "Can you track rankings in ChatGPT?",
    a: "Yes. Add the prompts your buyers type, pick ChatGPT, and each run collects up to five answers read from the ChatGPT product itself, with web search on and a country if you set one. You get the share of answers that named you, the share that cited your site, how early you appeared, which competitors were named instead, and the searches ChatGPT ran to build the answer.",
  },
  {
    q: "Do you track Google AI Overviews or AI Mode?",
    a: "Not in this tracker, and AI Mode not at all yet. The AI Rank Tracker covers ChatGPT, Claude, Gemini and Perplexity. For AI Overviews there are two other places in FreeSERP: the Google rank tracker records, for each tracked keyword, whether an AI Overview appeared and whether your site was cited in it, and the AEO & GEO audit puts real questions to AI Overviews alongside the other engines. Both run on the same credit balance.",
  },
  {
    q: "How do I get my brand into AI answers?",
    a: "The tracker tells you where to aim; the work happens on your own site and around the web. A low mention rate on a prompt usually means no page of yours answers that question directly, so write one that does, in clear, quotable sentences. Fan-out queries show the exact searches the assistant ran, which tells you what that page needs to rank for. Cited sources show which sites the assistants trust in your category — that is where reviews, listings and mentions are worth earning. And keep the basics right: the same brand facts everywhere, structured data on key pages, and AI crawlers allowed in. The AEO & GEO audit checks crawler access and schema for you.",
  },
  {
    q: "How will I know it's working?",
    a: "Put your prompts on a weekly cadence and watch mention rate, citation rate and prominence move, platform by platform. Each run collects several answers per prompt, so a change in the chart is a change in the rate rather than one lucky answer, and Claude and Perplexity run on pinned models, so a shift there reflects your visibility rather than a model swap. Share of voice tells you whether you gained on the competitors you listed or the whole category moved.",
  },
  {
    q: "How much does AI rank tracking cost?",
    a: "Plans start at $9/month for 500 credits. An answer costs 5 credits on ChatGPT and Gemini, 10 on Perplexity and 35 on Claude — Claude costs us about six times as much an answer, and pricing it apart stops the cheap platforms subsidising it. A run is one prompt × the platforms you picked × your samples per run, so one prompt on every platform at three samples each is 165 credits.",
  },
  {
    q: "How often should I check AI rankings?",
    a: "Weekly, for most prompts. That is the cadence we recommend because AI answers drift slowly enough that daily checks mostly buy noise. You can also run a prompt daily, every three days or monthly, or leave it manual and run it yourself — after you ship a change, for example.",
  },
  {
    q: "Why does my AI rank change when I check again?",
    a: "Because the assistants do not answer the same question the same way twice: they sample with temperature, and the sources they retrieve shift. A single answer is one roll of the dice. That is why every run collects up to five answers per prompt and platform and reports a rate, and why Claude and Perplexity run on a pinned model, so a model update does not move your numbers on its own.",
  },
  {
    q: "What's the difference between a mention and a citation?",
    a: "A mention is the assistant naming your brand in the text of its answer. A citation is the assistant linking to your site as a source. They are tracked separately and never merged: being named is awareness, being cited means your page was used to build the answer, and the two take different work to win.",
  },
  {
    q: "Why use a tracker instead of asking ChatGPT myself?",
    a: "Because these models do not answer identically twice. Ask once by hand and you learn what one roll of the dice said, on one platform, with no history behind it. The tracker asks each prompt up to five times per platform, on a schedule, stores every answer, and turns them into a mention rate you can compare with last week's and with your competitors'.",
  },
  {
    q: "Can I track a specific country?",
    a: "On ChatGPT, Claude and Perplexity, yes — set a country on the prompt and the answer is retrieved for that market. Gemini rejects country targeting at the API level, so Gemini answers are global. We would rather say that than quietly return a global answer labelled as a local one.",
  },
  {
    q: "How is AI rank tracking different from Google rank tracking?",
    a: "No, and it does not replace it. There is no position 1 to 10 in an AI answer — there is being named or not, being cited or not, and how early you turn up. FreeSERP tracks both worlds on one account and one balance: Google, Maps and YouTube positions beside AI visibility.",
  },
  {
    q: "Is there a free AI rank tracker?",
    a: "Not on the Free plan: AI tracking is on paid plans, from $9/month, which needs a card. The Free plan needs no card and covers Google rank tracking with 100 credits a month for your first 3 months. Plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.",
  },
];

const SITE = "https://freeserp.com";

/** The page column. 1139px, matching /audit-suite. */
const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function AiRankTrackerPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  // Pattern: components/rank-tracker/copy.ts. Offers come from CREDIT_PLANS
  // (paid only: the Free plan does not include AI tracking). No aggregateRating.
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FreeSERP AI Rank Tracker",
    description: baseMetadata.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE}/ai-rank-tracker`,
    offers: CREDIT_PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.label,
      price: String(plan.price),
      priceCurrency: "USD",
      description: `${plan.credits.toLocaleString("en-US")} credits a month, billed monthly`,
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Tracking Suite", item: `${SITE}/tracking-suite` },
      { "@type": "ListItem", position: 3, name: "AI Rank Tracker", item: `${SITE}/ai-rank-tracker` },
    ],
  };

  return (
    <div className={`airt-scope ${inter.className} w-full overflow-x-hidden`}>
      {[faqSchema, appSchema, breadcrumbSchema].map((s) => (
        <script
          key={s["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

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
            <a
              href="#platforms"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/8 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-white/72 transition-colors hover:border-white/30"
            >
              <span className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white uppercase">
                New
              </span>
              A page for every assistant you track
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            <h1 className="airt-h1 mx-auto mt-7 max-w-[19ch] text-white">
              AI rank tracker for ChatGPT, Claude, Gemini and Perplexity
            </h1>

            <p className="airt-lead mx-auto mt-6 max-w-[62ch]">
              An AI rank tracker asks ChatGPT, Claude, Gemini and Perplexity the questions your
              buyers ask and measures how often your brand is named, cited, and how early it
              appears. FreeSERP does it on a schedule, stores every answer, and shows which
              competitors are named instead.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Cta placement="hero" label="Get started" />
              <a href="#platforms" className="airt-btn airt-btn-lg airt-btn-ghost">
                See the platforms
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
              <div
                key={p}
                className="flex items-start gap-2.5 rounded-[14px] border border-[#eaeaea] bg-white px-4 py-3.5 text-[14px] leading-[1.4] font-medium"
              >
                <Check className="mt-px h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={2.6} />
                {p}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-[13px] text-[var(--muted)]">
            Above: one brand&rsquo;s prompts, scored on every platform
          </p>
        </div>

        <DemoSection title="AI rank tracking demo: who ChatGPT names instead of you">
          <AiAnswerDemo />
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
              title="What FreeSERP does on each assistant"
              sub="Reached in whichever way gives the truest answer, and scored the same way once the answer is in."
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
                        <h3 className="text-[21px] font-semibold tracking-[-0.6px]">{p.name}</h3>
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
        <section className="py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="Side by side"
              title="Where they actually differ"
              sub="Measured against the live APIs, not assumed — including the one limitation we would rather state than paper over."
            />

            <div className="airt-table-scroll mt-12">
              <table className="airt-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col">Answer comes from</th>
                    <th scope="col">Model</th>
                    <th scope="col">Country targeting</th>
                    <th scope="col">Credits an answer</th>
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
              Web search is forced on wherever the platform allows it — Perplexity always
              retrieves, so there is nothing to force.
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
              sub="Brand mentions, citations, prominence and share of voice — the same metrics on every platform, so a number from ChatGPT and a number from Claude can sit in the same column."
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
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Prompts"
              name="What to track"
              title="Which prompts to track"
              sub="Not keywords — questions. These are the shapes that decide a shortlist before anyone opens a search engine."
            />
            <div className="mx-auto mt-11 flex max-w-[900px] flex-wrap justify-center gap-2.5">
              {CHIPS.map((c) => (
                <span key={c} className="airt-chip">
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
              title="How to track your brand in AI search"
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
        <section id="fix" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Next"
              name="After a low score"
              title="What to do when assistants don't name you"
              sub="A low mention rate is a to-do list, not a verdict. Four steps, each one a FreeSERP tool on the same credit balance."
            />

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
              title="AI visibility tracking features"
              sub="An AI visibility number is only worth having if you can see the answer behind it, turn the gap into a fix, and get it out of the tool when the report is due."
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
        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Choose the plan that fits"
              sub="AI visibility is on every paid plan, with rank tracking, audits and keyword research on the same balance. Free covers Google rank tracking."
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
                    {plan.credits.toLocaleString()} credits — about{" "}
                    {Math.floor(plan.credits / 5).toLocaleString()} AI answers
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
                  A run is prompts × platforms × samples. Tell us how many prompts you want to
                  watch, on which assistants and how often, and we will size the balance for you.
                </p>
              </div>
              <a
                href="mailto:support@freeserp.com"
                className="airt-btn airt-btn-sm airt-btn-ink shrink-0"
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
                <figure key={t.name} className="airt-card flex flex-col p-7">
                  {/* Amber, not the accent — a blue five-star row reads as UI
                      rather than as a rating. */}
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
              Find out what the assistants say about you
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              ChatGPT, Claude, Gemini and Perplexity on one credit balance, from $9/month — and
              every answer stored so you can read it for yourself.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Get started" />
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
