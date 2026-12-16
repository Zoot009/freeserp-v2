// Every word on /rank-tracker, in English, Spanish and Brazilian Portuguese.
//
// Spanish and Portuguese exist because the page already gets search traffic for
// "rank tracker gratis" / "grátis": those pages lead with that word. Images and
// layout are shared; only the words change. The structured data (FAQPage etc.)
// is built from this same copy, so the markup always matches what is visible.
//
// Limits and prices are bound to the constants the site already uses: the guest
// allowance (serp-checker/data), the free trial (site/freePlan) and the plans
// (app/pricing/PricingPlans), so this page can't drift from /pricing.

import type { SerpFormLabels, TrackerResultText } from "@/components/serp-checker/SerpForm";
import type { SampleReportCopy } from "@/components/landing/SampleReport";
import { COUNTRY_COUNT, GUEST_CHECKS_PER_DAY, GUEST_RESULTS } from "@/components/serp-checker/data";
import { FREE_PLAN } from "@/components/site/freePlan";
import { CREDIT_PLANS, LITE_PLAN } from "@/app/pricing/PricingPlans";
import { plainText } from "@/components/site/RichText";

export type Lang = "en" | "es" | "pt";
export const LANGS: Lang[] = ["en", "es", "pt"];

const SITE = "https://freeserp.com";
export const PATHS: Record<Lang, string> = { en: "/rank-tracker", es: "/es/rank-tracker", pt: "/pt/rank-tracker" };
export const pageUrl = (lang: Lang) => `${SITE}${PATHS[lang]}`;
/** hreflang / lang codes, as the redlines list them (en, es, pt). */
export const HREFLANG: Record<Lang, string> = { en: "en", es: "es", pt: "pt" };
export const LANG_NAMES: Record<Lang, string> = { en: "English", es: "Español", pt: "Português" };

// ── Numbers every language quotes ────────────────────────────────────────────
const STARTER = CREDIT_PLANS[0]!;
const TRIAL_CHECKS = FREE_PLAN.monthlyCredits / FREE_PLAN.creditsPerCheck; // 20
const LITE_YEAR = LITE_PLAN.annual * 12; // $12
const LITE_CHECKS = LITE_PLAN.credits / FREE_PLAN.creditsPerCheck; // 20
const STARTER_YEAR = STARTER.annual * 12; // $108
const STARTER_CHECKS = STARTER.credits / FREE_PLAN.creditsPerCheck; // 100
/** Keywords one plan can check every day for a 30-day month. */
const STARTER_DAILY = Math.floor(STARTER.credits / (FREE_PLAN.creditsPerCheck * 30)); // 3
const SAMPLE_HREF = "/reports/rank-tracking-report.html";

type Item = { title: string; desc: string; alt: string };
type Row = string[];

export interface RankTrackerCopy {
  meta: { title: string; description: string; keywords: string };
  hero: {
    h1: string;
    sub: string;
    breadcrumbHome: string;
    breadcrumb: string;
    reportButton: string;
    languages: string;
    /** Links under the form: plans summary → #plans, comparison → #compare, full SERP → /serp-checker. */
    plansLink: string;
    compareLink: string;
    serpLink: string;
  };
  /** Facts strip directly below the form. */
  facts: { value: string; label: string }[];
  form: Partial<SerpFormLabels>;
  submitLabel: string;
  result: TrackerResultText;
  demo: { title: string; sub: string };
  steps: { title: string; sub: string; items: { label: string; title: string; text: string; alt: string }[] };
  why: { title: string; p1: string; p2: string; note: string; items: Item[] };
  useCases: { title: string; sub: string; items: Item[] };
  sampleReport: SampleReportCopy;
  serpTracking: { title: string; intro: string; items: { title: string; text: string }[] };
  platforms: {
    title: string;
    intro: string;
    paid: string;
    note: string;
    items: { id?: string; title: string; text: string; href: string; link: string }[];
  };
  plans: { title: string; intro: string; head: Row; rows: Row[]; cta: string; compare: string };
  compare: { title: string; intro: string; head: Row; rows: { tool: string; href: string; cells: Row }[]; reviewed: string };
  guides: { title: string; items: { title: string; text: string; href: string }[] };
  faq: { tag: string; title: string; intro: string; items: { q: string; a: string }[] };
  cta: { badge: string; title: string; text: string; check: string; signup: string; dashboard: string };
  /** App path for sign-up (the app has /es; it has no Portuguese, so pt uses English). */
  signupPath: string;
  schema: {
    home: string;
    breadcrumb: string;
    appName: string;
    appDescription: string;
    offer: string;
    features: string[];
    howToName: string;
    howToDescription: string;
  };
}

/** Same images in every language: matched to the five steps (manual check, save, location, compare, schedule). */
export const STEP_SHOTS = [
  { src: "/serp-checker/step-4-run-serp-check.png", w: 1430, h: 749 },
  { src: "/serp-checker/step-1-create-project.png", w: 1440, h: 751 },
  { src: "/serp-checker/step-2-track-keywords.png", w: 1438, h: 752 },
  { src: "/serp-checker/step-3-competitor-spy.png", w: 1436, h: 751 },
  { src: "/serp-checker/step-5-monitor-movements.png", w: 1431, h: 747 },
];

const COMPARE_LINKS = {
  freeserp: "https://freeserp.com/rank-tracker",
  seobility: "https://www.seobility.net/en/rankingcheck/",
  seoReviewTools: "https://www.seoreviewtools.com/rank-checker/",
  ahrefs: "https://ahrefs.com/keyword-rank-checker",
  seRankingChecker: "https://seranking.com/google-ranking-checker.html",
  seRankingTracker: "https://seranking.com/position-tracking.html",
};

const GUIDES = {
  momentum: "/blog/ranking-momentum-freeserp-guide",
  intent: "/blog/search-intent-drift-freeserp-analysis",
  maps: "/blog/google-maps-ranking-factors-freeserp",
};

// ─────────────────────────────────────────────────────────────────────────────
const EN: RankTrackerCopy = {
  meta: {
    title: "Free Rank Tracker – Check Google Rankings | FreeSERP",
    description: `Check your Google position instantly without signing up. Choose from ${COUNTRY_COUNT} countries on mobile or desktop. Save keywords with a free ${FREE_PLAN.months}-month trial.`,
    keywords:
      "free rank tracker, rank tracker, keyword rank tracker, google rank tracker, mobile rank tracker, daily rank tracker, web based rank tracker, bing rank tracker, rank tracker online",
  },
  hero: {
    h1: "Free Rank Tracker",
    sub: `Check where your website ranks on Google. Choose a country and device to see your position without signing up. Save keywords with a free ${FREE_PLAN.months}-month trial. Daily scheduling requires a paid plan.`,
    breadcrumbHome: "Home",
    breadcrumb: "Rank Tracker",
    reportButton: "View sample report",
    languages: "Also in",
    plansLink: "What’s free and what’s paid",
    compareLink: "Compare free rank trackers",
    serpLink: "View the full Google SERP",
  },
  facts: [
    { value: `Top ${GUEST_RESULTS}`, label: "Google positions in a free check" },
    { value: `${COUNTRY_COUNT} countries`, label: "Country-level checks" },
    { value: "Mobile + desktop", label: "Separate results" },
    { value: "No sign-up", label: "One-off checks" },
  ],
  form: {
    websitePlaceholder: "e.g. example.com",
    keywordPlaceholder: "e.g. running shoes",
    keywordHint: "One-off checks use a country. Choose a city inside a saved project.",
    keywordIsUrl: "That's a website. Put it under Your website, and here type what people search for, e.g. “running shoes”.",
    keywordRequired: "Enter a keyword to check, e.g. “running shoes”.",
  },
  submitLabel: "Check my Google ranking",
  result: {
    locale: "en",
    position: "Your Google position",
    rankingUrl: "Ranking URL",
    noMatch: "No match in the first {n} organic results checked. The page may rank lower.",
    checked: "Checked",
    save: "Save and track this keyword",
    trialTerms: `Free ${FREE_PLAN.months}-month trial, no card: ${FREE_PLAN.projects} project, ${FREE_PLAN.keywordsPerProject} keywords, up to ${FREE_PLAN.checksPerDay} manual checks a day. You confirm the project before anything is saved. Daily scheduling needs a paid plan.`,
    another: "Check another keyword",
    troubleshoot: "Why is my site missing?",
    limit: "You've used today's free checks.",
    resets: "They reset {when}.",
    limitNext: "Save keywords with the free trial to keep checking, or open the sample report.",
    error: "Couldn't load results. Try again.",
    retry: "Try again",
  },
  demo: {
    title: "Try the rank tracker online",
    sub: "Select a sample keyword to see its position history. Switch devices or search engines to compare results.",
  },
  steps: {
    title: "How to use a web-based rank tracker",
    sub: "Check a keyword now. Save it to build a history. Automatic daily checks require a paid plan.",
    items: [
      { label: "Check position", title: "Check your Google position", text: "Enter your website and keyword, choose a country and device, and run a free check. No account needed.", alt: "FreeSERP manual check view with website, keyword, country and device inputs" },
      { label: "Save keyword", title: "Save the keyword to a project after signup", text: "Sign up and confirm the project. Your original check settings come with you, and nothing is saved until you confirm.", alt: "FreeSERP project setup screen for saving a domain and its keywords" },
      { label: "Location + device", title: "Choose the target location and device", text: "Set the country or a supported city, and desktop or mobile, so every saved check compares like with like.", alt: "FreeSERP saved keywords table filtered by country and device" },
      { label: "Compare history", title: "Compare history and competing pages", text: "Read each keyword’s position history and the pages ranking around yours to decide what to review next.", alt: "FreeSERP competitor view showing domains that rank for the same keywords" },
      { label: "Daily + alerts", title: "Enable daily checks and alerts on an eligible paid plan", text: "Turn on scheduled daily checks and rank-change alerts once your plan and credits cover them.", alt: "FreeSERP latest movements feed with the biggest rank gains and drops" },
    ],
  },
  why: {
    title: "What is keyword rank tracking?",
    p1: "Keyword rank tracking records where a page appears for a search over time. Compare the same keyword, device and location to see what moved.",
    p2: "One check is a snapshot. A saved project keeps every result, so over weeks you can see whether an update worked, when a change happened and which pages moved past yours.",
    note: "Only need to [check one website’s position](/website-ranking-checker) or [see the full Google results for a keyword](/serp-checker)? Those tools are free. To watch positions move over time, save the keyword to a tracking project.",
    items: [
      { title: "Why your own Google search looks different", desc: "Your search history, the time of the search, your device and your location all change what Google shows you. Compare checks with the same settings instead of one manual search.", alt: "rank-tracker — why your own Google search looks different" },
      { title: "Country checks and city projects", desc: "A one-off check uses a country. City targeting is a setting in a saved project. For visibility across a neighborhood, use the [Google Maps rank tracker](/google-maps-rank-tracker) grid.", alt: "rank-tracker — country checks and city-level projects" },
      { title: "Mobile rank tracker for Google", desc: "Compare the same keyword on mobile and desktop. Keep separate histories so a change on one device doesn’t hide a change on the other.", alt: "rank-tracker — mobile rank tracker for Google" },
      { title: "Up to 100 organic positions", desc: `A saved project’s rank lookup searches up to 100 organic positions, depending on your plan; a free one-off check reads the top ${GUEST_RESULTS}. The matching URL is recorded separately from the SERP features on the page.`, alt: "rank-tracker — organic positions and ranking URL" },
      { title: "Ranking history and alerts", desc: "One check is a snapshot; tracking is a trend. Saved projects keep a position history for each keyword. Automatic monitoring and rank-change alerts are paid features.", alt: "rank-tracker — keyword position history and paid alerts" },
    ],
  },
  useCases: {
    title: "How teams use a Google rank tracker",
    sub: "Follow a set of keywords in one project and use changes in position to decide what to review next.",
    items: [
      { title: "Freelancers", desc: "Compare 30-day changes for each client keyword before the monthly update. PDF and CSV export come with paid plans.", alt: "rank-tracker — freelancers comparing 30-day changes" },
      { title: "Business owners", desc: "Watch the few pages that bring inquiries and see whether their keywords move up or down week to week.", alt: "rank-tracker — business owners watching pages that bring inquiries" },
      { title: "Agencies", desc: "Give each client a project and share a read-only report. Sharing and exports depend on the plan.", alt: "rank-tracker — agencies sharing read-only reports" },
      { title: "Local teams", desc: "Compare city projects for the same keywords, and use the [Maps grid](/google-maps-rank-tracker) for neighborhood visibility.", alt: "rank-tracker — local teams comparing city projects" },
      { title: "Editors", desc: `Check which URL ranks after an update. See the [sample report](${SAMPLE_HREF}) for how changes are laid out.`, alt: "rank-tracker — editors checking which URL ranks after an update" },
      { title: "In-house SEOs", desc: `Investigate sudden declines by comparing devices, locations and the pages above yours. Read the [guide to search intent changes](${GUIDES.intent}).`, alt: "rank-tracker — in-house SEOs investigating sudden declines" },
    ],
  },
  sampleReport: {
    eyebrow: "Report",
    title: "See a sample keyword ranking report",
    description:
      "Example data shows how a saved project’s report is laid out: ranking bands, 1-, 7- and 30-day changes and the features detected for each keyword. Viewing the sample is separate from creating your own.",
    points: [
      "Keywords in each ranking band and average position",
      "Top gainers and losers over 7 days",
      "Every keyword with its 1-, 7- and 30-day change",
      "Detected SERP features for each keyword",
    ],
    view: "View sample report",
    download: "Open report to save as PDF",
    note: "Example data, opens in a new tab. Use “Download PDF” inside the report to save it. Reports, PDF export and email digests for your own projects need a paid plan.",
  },
  serpTracking: {
    title: "What does a daily rank tracker record?",
    intro: "On eligible paid plans, our tracker repeats each scheduled check and saves the position, ranking URL and detected search features.",
    items: [
      { title: "Scheduled daily checks", text: `Each scheduled keyword is checked automatically every day. Scheduling needs a paid plan, from $${STARTER.price}/month (Starter), plus enough credits for your keywords.` },
      { title: "Position history", text: "Each day’s position is stored, so you can read the trend over weeks instead of a single snapshot." },
      { title: "Ranking URL changes", text: "The tracker records which of your pages ranks each day, so you notice when Google swaps one page for another." },
      { title: "SERP features", text: "Featured snippets, People also ask, local packs, videos and images are logged when detected, along with whether Google showed an AI Overview for the keyword." },
      { title: "Competitor positions", text: "See the domains ranking around you for each keyword and how their positions move against yours." },
      { title: "Rank-change alerts", text: "Paid projects can send an alert when a keyword moves past your threshold, drops off page one or gains a new SERP feature." },
    ],
  },
  platforms: {
    title: "Track rankings beyond Google Search",
    intro: "Search engines, videos, local grids and AI answers are measured separately. Each one keeps its own results.",
    paid: "Paid feature",
    note: "A Google AI Overview is a search feature. A citation in an AI assistant’s answer is a separate measurement, shown in its own report.",
    items: [
      { id: "bing", title: "Bing rank tracker", text: "Track the same keyword in Bing and Google separately. Compare the matching URLs and position history for each search engine.", href: "/pricing", link: "See plans with Bing tracking" },
      { title: "Google Maps rank tracker", text: "See how local rankings vary across a grid around your business. Compare the same points across scans.", href: "/google-maps-rank-tracker", link: "Open the Maps rank tracker" },
      { title: "YouTube rank tracker", text: "Track where your video appears for a search on YouTube. Use the video URL to identify the result.", href: "/youtube-rank-tracker", link: "Open the YouTube rank tracker" },
      { title: "AI answer tracking", text: "Check whether AI assistants mention your brand or cite your site. View the answer and source separately from organic rankings.", href: "/ai-rank-tracker", link: "Open the AI rank tracker" },
    ],
  },
  plans: {
    title: "What’s free and when do I need a paid plan?",
    intro: "A one-off check is free. Saving keywords starts a free trial. Automatic daily checks need a paid plan.",
    head: ["Access", "Price and scope", "Limits"],
    rows: [
      ["Guest", "Free one-off Google check", `No account or card. ${GUEST_CHECKS_PER_DAY} checks a day, top ${GUEST_RESULTS} positions, one country and device per check.`],
      ["Free trial", `${FREE_PLAN.months} months • $0 • no card`, `${FREE_PLAN.projects} project, ${FREE_PLAN.keywordsPerProject} saved keywords, up to ${FREE_PLAN.checksPerDay} manual checks a day. ${FREE_PLAN.monthlyCredits} credits a month at ${FREE_PLAN.creditsPerCheck} per keyword = ${TRIAL_CHECKS} checks a month. Access ends after month ${FREE_PLAN.months}.`],
      ["Lite", `Annual only • $${LITE_YEAR}/year ($${LITE_PLAN.annual}/month equivalent)`, `${LITE_PLAN.credits} credits a month, which covers ${LITE_CHECKS} keyword checks. Not enough for daily tracking of a keyword all month.`],
      ["Starter", `$${STARTER.price}/month, or $${STARTER_YEAR}/year billed annually`, `${STARTER.credits} credits a month = ${STARTER_CHECKS} keyword checks, enough for ${STARTER_DAILY} keywords checked daily if all credits go to tracking.`],
    ],
    cta: "Check my Google ranking",
    compare: "Compare plans",
  },
  compare: {
    title: "Which free rank tracker is best for your workflow?",
    intro:
      "When choosing free rank tracker software, check how far it searches and which locations it covers. For ongoing monitoring, compare how often it updates, how long free access lasts and whether you can save results.",
    head: ["Tool", "Free lookup or preview", "Location and access", "When you need history"],
    rows: [
      { tool: "FreeSERP", href: COMPARE_LINKS.freeserp, cells: [`One-off Google position check across the top 50 results. No signup.`, `${COUNTRY_COUNT} countries and separate devices. City selection belongs to saved projects.`, `Manual trial for ${FREE_PLAN.months} months. Starter covers ${STARTER_DAILY} daily keywords at $${STARTER.price}/month.`] },
      { tool: "Seobility", href: COMPARE_LINKS.seobility, cells: ["Shows the top 20 with snippet previews.", "Basic account advertises 5 checks a day. National and local search options.", "Check the plan separately for scheduled monitoring."] },
      { tool: "SEO Review Tools", href: COMPARE_LINKS.seoReviewTools, cells: ["First page only. Up to 10 keywords per request.", "Desktop in 14 countries and mobile in 5. No city-level lookup.", "A multi-keyword request is a snapshot."] },
      { tool: "Ahrefs", href: COMPARE_LINKS.ahrefs, cells: ["Free keyword rank lookup with a top 10 SERP view.", "Choose a location to inspect competing results.", "Its paid tracker is separate from this free view."] },
      { tool: "SE Ranking", href: COMPARE_LINKS.seRankingChecker, cells: ["5 free Google checks a day. Includes an AI Overviews option.", "Use the country and device controls in the checker.", "Its Position Tracking product has a [separate page](" + COMPARE_LINKS.seRankingTracker + ")."] },
    ],
    reviewed: "From each tool’s official page. Reviewed 15 Dec 2026.",
  },
  guides: {
    title: "Guides to understanding your rankings",
    items: [
      { title: "Ranking momentum", text: "Read position changes as a trend, not a single move.", href: GUIDES.momentum },
      { title: "Search intent changes", text: "Why the pages Google ranks for a query can change type.", href: GUIDES.intent },
      { title: "Google Maps ranking factors", text: "What moves local pack and Maps positions.", href: GUIDES.maps },
    ],
  },
  faq: {
    tag: "Common Questions",
    title: "Frequently asked questions",
    intro: "How to check and track rankings, what’s free and how to read the results. Still stuck? Email support@freeserp.com.",
    items: [
      { q: "What is keyword rank tracking?", a: "It records where your pages appear for selected searches over time. Keep the country, device and search engine consistent to see how a ranking changes." },
      { q: "How do I check my rankings?", a: "Enter your website and a keyword. Choose a country and device, then select [Check my Google ranking](#check). You can see the result without creating an account." },
      { q: "Do I need a rank checker or a rank tracker?", a: "Use a [checker](/website-ranking-checker) for a snapshot. Use a tracker to save positions over time; automatic daily checks need a paid plan. For the whole results list, open the [SERP checker](/serp-checker)." },
      { q: "Is the rank tracker really free?", a: `One-off checks need no account (${GUEST_CHECKS_PER_DAY} a day). A free ${FREE_PLAN.months}-month trial includes ${FREE_PLAN.projects} project, ${FREE_PLAN.keywordsPerProject} keywords and ${TRIAL_CHECKS} keyword checks per month, with up to ${FREE_PLAN.checksPerDay} manual checks a day. Daily scheduling is paid: see [pricing](/pricing).` },
      { q: "How accurate is the result?", a: "Each result shows the location, device and time of the check, and the position reflects those settings. Compare the ranking URL, device and location before interpreting a difference. A later search can return a different order." },
      { q: "How do I track local keyword rankings?", a: "Choose a country for a quick check. Set a supported city in a saved project for local comparisons. Use the [Maps grid](/google-maps-rank-tracker) for visibility around a business." },
      { q: "Why do mobile and desktop results differ?", a: "The results layout and ranking order can change by device. Compare the same keyword in the same location on both devices and keep their histories separate." },
      { q: "Which SERP features can I see?", a: "Look for detected features such as featured snippets, People also ask, videos and local packs; saved projects also note whether Google showed an AI Overview. An AI Overview in Google is different from an answer in a separate AI assistant, which the [AI rank tracker](/ai-rank-tracker) measures." },
      { q: "How do I track competitors?", a: "Run the same check with a competitor’s domain. For a broader review, open [Competitor Analysis](/competitor-analysis) to compare ranking pages and keyword gaps; it needs a paid plan." },
      { q: "How often should I check?", a: "Check manually when you publish an update or need a snapshot. For automatic daily monitoring, choose a paid plan with enough credits for your keywords." },
      { q: "Can I share my ranking reports?", a: `Open the [sample report](${SAMPLE_HREF}) to preview the layout. Eligible paid plans let you export PDF or CSV files or share a read-only report with a client.` },
      { q: "What data do you store?", a: "Saved projects contain your selected domains and keywords. See the [privacy policy](/privacy) for details on how we handle your data, including information from one-off checks." },
      { q: "What page of Google am I on?", a: "Use your organic position. Position 14 is the fourth result after the first ten organic listings. Ads, search features and changing layouts make page numbers an unreliable guide." },
      { q: "Why can’t I just search for myself?", a: "You can, but your browser history, location and timing can affect what you see. If the results differ, check the domain, country and device, then rerun the search." },
    ],
  },
  cta: {
    badge: "Get Started",
    title: "Check your Google ranking now",
    text: "Check one keyword without signing up. Save it to a project to compare future results. Automatic daily checks require a paid plan.",
    check: "Check one keyword",
    signup: "Start a free trial",
    dashboard: "Already have an account? Open dashboard",
  },
  signupPath: "/signup",
  schema: {
    home: "Home",
    breadcrumb: "Rank Tracker",
    appName: "FreeSERP Free Rank Tracker",
    appDescription: "Web-based rank tracker: check a Google position without signing up, then save keywords to a project to compare their history by country, city and device.",
    offer: `Free one-off checks, and a free ${FREE_PLAN.months}-month trial for saved keywords. No credit card required.`,
    features: [
      "One-off Google position checks without signup",
      "Country-level checks and city-level saved projects",
      "Separate mobile and desktop results",
      "Ranking URL and detected SERP features",
      "Position history for saved keywords",
      "Scheduled daily checks and rank-change alerts on paid plans",
    ],
    howToName: "How to use a web-based rank tracker",
    howToDescription: "Check a keyword now. Save it to build a history. Automatic daily checks require a paid plan.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
const ES: RankTrackerCopy = {
  meta: {
    title: "Rank Tracker gratis | Consulta tu posición en Google",
    description: "Consulta tu posición en Google sin registrarte. Elige país y dispositivo. Guarda tus palabras clave con una prueba de tres meses. El seguimiento diario es de pago.",
    keywords: "rank tracker gratis, rank tracker, seguimiento de posiciones gratis, posición en Google, comprobar posición en Google, seguimiento de keywords, rank tracker móvil",
  },
  hero: {
    h1: "Rank Tracker gratis",
    sub: "Comprueba en qué posición de Google está tu web. Elige país y dispositivo para ver tu posición sin registrarte. Guarda palabras clave con una prueba gratis de tres meses. La programación diaria requiere un plan de pago.",
    breadcrumbHome: "Inicio",
    breadcrumb: "Rank Tracker",
    reportButton: "Ver informe de ejemplo",
    languages: "También en",
    plansLink: "Qué es gratis y qué es de pago",
    compareLink: "Comparar rank trackers gratis",
    serpLink: "Ver la SERP completa de Google",
  },
  facts: [
    { value: `Top ${GUEST_RESULTS}`, label: "Posiciones en una comprobación gratis" },
    { value: `${COUNTRY_COUNT} países`, label: "Comprobaciones por país" },
    { value: "Móvil + ordenador", label: "Resultados separados" },
    { value: "Sin registro", label: "Comprobaciones puntuales" },
  ],
  form: {
    website: "Tu web",
    websitePlaceholder: "p. ej. ejemplo.com",
    keyword: "Palabra clave",
    keywordPlaceholder: "p. ej. zapatillas running",
    keywordHint: "Las comprobaciones puntuales usan un país. Elige ciudad dentro de un proyecto guardado.",
    keywordIsUrl: "Eso es una web. Ponla en «Tu web» y aquí escribe lo que la gente busca, p. ej. «zapatillas running».",
    websiteRequired: "Escribe tu web, p. ej. ejemplo.com.",
    keywordRequired: "Escribe una palabra clave, p. ej. «zapatillas running».",
    country: "País",
    device: "Dispositivo",
    desktop: "Ordenador",
    mobile: "Móvil",
    checking: "Comprobando…",
    sitTight: "Un momento — comprobando «{keyword}»… puede tardar unos 20–30 segundos.",
  },
  submitLabel: "Consultar mi posición",
  result: {
    locale: "es",
    position: "Tu posición en Google",
    rankingUrl: "URL que posiciona",
    noMatch: "Sin coincidencia en los primeros {n} resultados orgánicos comprobados. La página puede estar más abajo.",
    checked: "Comprobado",
    save: "Guardar y seguir esta palabra clave",
    trialTerms: `Prueba gratis de ${FREE_PLAN.months} meses, sin tarjeta: ${FREE_PLAN.projects} proyecto, ${FREE_PLAN.keywordsPerProject} palabras clave, hasta ${FREE_PLAN.checksPerDay} comprobaciones manuales al día. Confirmas el proyecto antes de guardar nada. La programación diaria requiere un plan de pago.`,
    another: "Comprobar otra palabra clave",
    troubleshoot: "¿Por qué no aparece mi web?",
    limit: "Has usado las comprobaciones gratis de hoy.",
    resets: "Se renuevan {when}.",
    limitNext: "Guarda palabras clave con la prueba gratis para seguir comprobando, o abre el informe de ejemplo.",
    error: "No se pudieron cargar los resultados. Inténtalo de nuevo.",
    retry: "Reintentar",
  },
  demo: {
    title: "Prueba el rank tracker online",
    sub: "Elige una palabra clave de ejemplo para ver su historial de posiciones. Cambia de dispositivo o de buscador para comparar resultados.",
  },
  steps: {
    title: "Cómo usar un rank tracker online",
    sub: "Comprueba una palabra clave ahora. Guárdala para crear un historial. Las comprobaciones diarias automáticas requieren un plan de pago.",
    items: [
      { label: "Comprobar posición", title: "Comprueba tu posición en Google", text: "Escribe tu web y tu palabra clave, elige país y dispositivo y haz una comprobación gratis. Sin cuenta.", alt: "Vista de comprobación manual de FreeSERP con web, palabra clave, país y dispositivo" },
      { label: "Guardar palabra clave", title: "Guarda la palabra clave en un proyecto tras registrarte", text: "Regístrate y confirma el proyecto. Los ajustes de tu comprobación se mantienen y no se guarda nada hasta que confirmas.", alt: "Pantalla de FreeSERP para crear un proyecto con un dominio y sus palabras clave" },
      { label: "Ubicación + dispositivo", title: "Elige la ubicación y el dispositivo", text: "Define el país o una ciudad disponible, y ordenador o móvil, para que cada comprobación guardada compare lo mismo.", alt: "Tabla de palabras clave guardadas en FreeSERP filtrada por país y dispositivo" },
      { label: "Comparar historial", title: "Compara el historial y las páginas competidoras", text: "Revisa el historial de cada palabra clave y las páginas que posicionan junto a la tuya para decidir qué revisar.", alt: "Vista de competidores de FreeSERP con dominios que posicionan para las mismas palabras clave" },
      { label: "Diario + alertas", title: "Activa comprobaciones diarias y alertas en un plan de pago", text: "Activa las comprobaciones diarias programadas y las alertas de cambios cuando tu plan y tus créditos lo cubran.", alt: "Últimos movimientos en FreeSERP con las mayores subidas y bajadas" },
    ],
  },
  why: {
    title: "¿Qué es el seguimiento de posiciones de palabras clave?",
    p1: "El seguimiento de posiciones registra dónde aparece una página para una búsqueda a lo largo del tiempo. Compara la misma palabra clave, dispositivo y ubicación para ver qué cambió.",
    p2: "Una comprobación es una foto. Un proyecto guardado conserva cada resultado, así que con las semanas ves si una mejora funcionó, cuándo hubo un cambio y qué páginas te adelantaron.",
    note: "¿Solo necesitas [comprobar la posición de una web](/website-ranking-checker) o [ver todos los resultados de Google para una palabra clave](/serp-checker)? Esas herramientas son gratis. Para ver cómo cambian las posiciones, guarda la palabra clave en un proyecto.",
    items: [
      { title: "Por qué tu propia búsqueda en Google se ve distinta", desc: "Tu historial, la hora de la búsqueda, tu dispositivo y tu ubicación cambian lo que te muestra Google. Compara comprobaciones con los mismos ajustes en lugar de una búsqueda manual.", alt: "rank tracker gratis — por qué tu búsqueda en Google se ve distinta" },
      { title: "Comprobaciones por país y proyectos por ciudad", desc: "Una comprobación puntual usa un país. La ciudad es un ajuste de un proyecto guardado. Para la visibilidad en un barrio, usa la cuadrícula del [rank tracker de Google Maps](/google-maps-rank-tracker).", alt: "rank tracker gratis — comprobaciones por país y proyectos por ciudad" },
      { title: "Rank tracker móvil para Google", desc: "Compara la misma palabra clave en móvil y ordenador. Mantén historiales separados para que un cambio en un dispositivo no oculte otro en el otro.", alt: "rank tracker gratis — rank tracker móvil para Google" },
      { title: "Hasta 100 posiciones orgánicas", desc: `La búsqueda de un proyecto guardado llega hasta 100 posiciones orgánicas, según tu plan; una comprobación puntual gratis lee el top ${GUEST_RESULTS}. La URL que coincide se registra aparte de las funciones de la SERP.`, alt: "rank tracker gratis — posiciones orgánicas y URL que posiciona" },
      { title: "Historial y alertas", desc: "Una comprobación es una foto; el seguimiento es una tendencia. Los proyectos guardan el historial de cada palabra clave. La monitorización automática y las alertas de cambios son de pago.", alt: "rank tracker gratis — historial de posiciones y alertas de pago" },
    ],
  },
  useCases: {
    title: "Cómo usan los equipos un rank tracker de Google",
    sub: "Sigue un grupo de palabras clave en un proyecto y usa los cambios de posición para decidir qué revisar después.",
    items: [
      { title: "Freelancers", desc: "Compara los cambios a 30 días de cada palabra clave de tus clientes antes del informe mensual. La exportación a PDF y CSV viene con los planes de pago.", alt: "rank tracker gratis — freelancers comparando cambios a 30 días" },
      { title: "Dueños de negocios", desc: "Vigila las pocas páginas que traen consultas y mira si sus palabras clave suben o bajan cada semana.", alt: "rank tracker gratis — negocios vigilando las páginas que traen consultas" },
      { title: "Agencias", desc: "Da a cada cliente un proyecto y comparte un informe de solo lectura. Compartir y exportar depende del plan.", alt: "rank tracker gratis — agencias compartiendo informes de solo lectura" },
      { title: "Equipos locales", desc: "Compara proyectos por ciudad para las mismas palabras clave y usa la [cuadrícula de Maps](/google-maps-rank-tracker) para la visibilidad por barrio.", alt: "rank tracker gratis — equipos locales comparando ciudades" },
      { title: "Editores", desc: `Comprueba qué URL posiciona tras una actualización. Mira el [informe de ejemplo](${SAMPLE_HREF}) para ver cómo se muestran los cambios.`, alt: "rank tracker gratis — editores comprobando qué URL posiciona" },
      { title: "SEOs internos", desc: `Investiga caídas repentinas comparando dispositivos, ubicaciones y las páginas por encima de la tuya. Lee la [guía sobre cambios de intención de búsqueda](${GUIDES.intent}).`, alt: "rank tracker gratis — SEOs investigando caídas repentinas" },
    ],
  },
  sampleReport: {
    eyebrow: "Informe",
    title: "Mira un informe de posiciones de ejemplo",
    description:
      "Los datos de ejemplo muestran cómo es el informe de un proyecto guardado: rangos de posición, cambios a 1, 7 y 30 días y las funciones detectadas de cada palabra clave. Ver el ejemplo es distinto de crear el tuyo.",
    points: [
      "Palabras clave por rango de posición y posición media",
      "Las que más suben y bajan en 7 días",
      "Cada palabra clave con su cambio a 1, 7 y 30 días",
      "Funciones de la SERP detectadas por palabra clave",
    ],
    view: "Ver informe de ejemplo",
    download: "Abrir informe para guardar en PDF",
    note: "Datos de ejemplo, se abre en una pestaña nueva. Usa «Download PDF» dentro del informe para guardarlo. Los informes, el PDF y los resúmenes por email de tus proyectos requieren un plan de pago.",
  },
  serpTracking: {
    title: "¿Qué registra un rank tracker diario?",
    intro: "En los planes de pago que lo incluyen, nuestro rastreador repite cada comprobación programada y guarda la posición, la URL que posiciona y las funciones de búsqueda detectadas.",
    items: [
      { title: "Comprobaciones diarias programadas", text: `Cada palabra clave programada se comprueba automáticamente cada día. Requiere un plan de pago, desde ${STARTER.price} $/mes (Starter), y créditos suficientes.` },
      { title: "Historial de posiciones", text: "Se guarda la posición de cada día, para que leas la tendencia de semanas y no una sola foto." },
      { title: "Cambios de URL", text: "El tracker registra qué página tuya posiciona cada día, para que notes cuando Google cambia una página por otra." },
      { title: "Funciones de la SERP", text: "Fragmentos destacados, «Otras preguntas», packs locales, vídeos e imágenes se registran cuando aparecen, junto con si Google mostró una AI Overview." },
      { title: "Posiciones de la competencia", text: "Mira los dominios que posicionan junto a ti en cada palabra clave y cómo se mueven frente a ti." },
      { title: "Alertas de cambios", text: "Los proyectos de pago pueden avisarte cuando una palabra clave supera tu umbral, sale de la página uno o gana una nueva función de la SERP." },
    ],
  },
  platforms: {
    title: "Sigue posiciones más allá de la búsqueda de Google",
    intro: "Buscadores, vídeos, cuadrículas locales y respuestas de IA se miden por separado. Cada uno guarda sus propios resultados.",
    paid: "Función de pago",
    note: "Una AI Overview de Google es una función de búsqueda. Una cita en la respuesta de un asistente de IA es una medida distinta, con su propio informe.",
    items: [
      { id: "bing", title: "Rank tracker de Bing", text: "Sigue la misma palabra clave en Bing y Google por separado. Compara las URL y el historial de cada buscador.", href: "/pricing", link: "Ver planes con Bing" },
      { title: "Rank tracker de Google Maps", text: "Mira cómo cambian las posiciones locales en una cuadrícula alrededor de tu negocio. Compara los mismos puntos entre escaneos.", href: "/google-maps-rank-tracker", link: "Abrir el rank tracker de Maps" },
      { title: "Rank tracker de YouTube", text: "Sigue dónde aparece tu vídeo para una búsqueda en YouTube. La URL del vídeo identifica el resultado.", href: "/youtube-rank-tracker", link: "Abrir el rank tracker de YouTube" },
      { title: "Seguimiento de respuestas de IA", text: "Comprueba si los asistentes de IA mencionan tu marca o citan tu web. La respuesta y la fuente se ven aparte de las posiciones orgánicas.", href: "/ai-rank-tracker", link: "Abrir el AI rank tracker" },
    ],
  },
  plans: {
    title: "¿Qué es gratis y cuándo necesito un plan de pago?",
    intro: "Una comprobación puntual es gratis. Guardar palabras clave inicia una prueba gratis. Las comprobaciones diarias automáticas requieren un plan de pago.",
    head: ["Acceso", "Precio y alcance", "Límites"],
    rows: [
      ["Invitado", "Comprobación puntual gratis en Google", `Sin cuenta ni tarjeta. ${GUEST_CHECKS_PER_DAY} comprobaciones al día, top ${GUEST_RESULTS}, un país y dispositivo por comprobación.`],
      ["Prueba gratis", `${FREE_PLAN.months} meses • 0 $ • sin tarjeta`, `${FREE_PLAN.projects} proyecto, ${FREE_PLAN.keywordsPerProject} palabras clave guardadas, hasta ${FREE_PLAN.checksPerDay} comprobaciones manuales al día. ${FREE_PLAN.monthlyCredits} créditos al mes a ${FREE_PLAN.creditsPerCheck} por palabra clave = ${TRIAL_CHECKS} comprobaciones al mes. El acceso termina tras el mes ${FREE_PLAN.months}.`],
      ["Lite", `Solo anual • ${LITE_YEAR} $/año (equivale a ${LITE_PLAN.annual} $/mes)`, `${LITE_PLAN.credits} créditos al mes, que cubren ${LITE_CHECKS} comprobaciones. No alcanza para seguir una palabra clave cada día todo el mes.`],
      ["Starter", `${STARTER.price} $/mes, o ${STARTER_YEAR} $/año con pago anual`, `${STARTER.credits} créditos al mes = ${STARTER_CHECKS} comprobaciones, suficiente para ${STARTER_DAILY} palabras clave diarias si todos los créditos van al seguimiento.`],
    ],
    cta: "Consultar mi posición",
    compare: "Comparar planes",
  },
  compare: {
    title: "¿Qué rank tracker gratis encaja mejor con tu forma de trabajar?",
    intro: "Al elegir un rank tracker gratis, mira hasta dónde busca y qué ubicaciones cubre. Para el seguimiento continuo, compara cada cuánto actualiza, cuánto dura el acceso gratis y si puedes guardar resultados.",
    head: ["Herramienta", "Consulta o vista previa gratis", "Ubicación y acceso", "Cuando necesitas historial"],
    rows: [
      { tool: "FreeSERP", href: COMPARE_LINKS.freeserp, cells: [`Comprobación puntual de tu posición en los 50 primeros resultados. Sin registro.`, `${COUNTRY_COUNT} países y dispositivos separados. La ciudad se elige en proyectos guardados.`, `Prueba manual de ${FREE_PLAN.months} meses. Starter cubre ${STARTER_DAILY} palabras clave diarias por ${STARTER.price} $/mes.`] },
      { tool: "Seobility", href: COMPARE_LINKS.seobility, cells: ["Muestra el top 20 con vista previa de los fragmentos.", "La cuenta básica anuncia 5 comprobaciones al día. Opciones nacionales y locales.", "Consulta su plan para el seguimiento programado."] },
      { tool: "SEO Review Tools", href: COMPARE_LINKS.seoReviewTools, cells: ["Solo la primera página. Hasta 10 palabras clave por consulta.", "Ordenador en 14 países y móvil en 5. Sin consulta por ciudad.", "Una consulta de varias palabras clave es una foto."] },
      { tool: "Ahrefs", href: COMPARE_LINKS.ahrefs, cells: ["Consulta gratis de posición con una vista del top 10.", "Elige una ubicación para ver los resultados competidores.", "Su tracker de pago es aparte de esta vista gratis."] },
      { tool: "SE Ranking", href: COMPARE_LINKS.seRankingChecker, cells: ["5 comprobaciones gratis al día en Google. Incluye opción de AI Overviews.", "Usa los controles de país y dispositivo del comprobador.", "Su producto Position Tracking tiene una [página aparte](" + COMPARE_LINKS.seRankingTracker + ")."] },
    ],
    reviewed: "Según la página oficial de cada herramienta. Revisado el 15 dic 2026.",
  },
  guides: {
    title: "Guías para entender tus posiciones",
    items: [
      { title: "Impulso de posiciones (inglés)", text: "Lee los cambios de posición como una tendencia, no como un movimiento aislado.", href: GUIDES.momentum },
      { title: "Cambios de intención de búsqueda (inglés)", text: "Por qué puede cambiar el tipo de páginas que Google posiciona.", href: GUIDES.intent },
      { title: "Factores de posicionamiento en Google Maps (inglés)", text: "Qué mueve las posiciones del pack local y de Maps.", href: GUIDES.maps },
    ],
  },
  faq: {
    tag: "Preguntas frecuentes",
    title: "Preguntas frecuentes",
    intro: "Cómo comprobar y seguir posiciones, qué es gratis y cómo leer los resultados. ¿Dudas? Escribe a support@freeserp.com.",
    items: [
      { q: "¿Qué es el seguimiento de posiciones de palabras clave?", a: "Registra dónde aparecen tus páginas para búsquedas concretas a lo largo del tiempo. Mantén el país, el dispositivo y el buscador para ver cómo cambia una posición." },
      { q: "¿Cómo compruebo mis posiciones?", a: "Escribe tu web y una palabra clave. Elige país y dispositivo y pulsa [Consultar mi posición](#check). Ves el resultado sin crear una cuenta." },
      { q: "¿Necesito un comprobador o un rank tracker?", a: "Usa un [comprobador](/website-ranking-checker) para una foto. Usa un tracker para guardar posiciones en el tiempo; las comprobaciones diarias automáticas requieren un plan de pago. Para la lista completa de resultados, abre el [SERP checker](/serp-checker)." },
      { q: "¿El rank tracker es gratis de verdad?", a: `Las comprobaciones puntuales no necesitan cuenta (${GUEST_CHECKS_PER_DAY} al día). La prueba gratis de ${FREE_PLAN.months} meses incluye ${FREE_PLAN.projects} proyecto, ${FREE_PLAN.keywordsPerProject} palabras clave y ${TRIAL_CHECKS} comprobaciones al mes, con hasta ${FREE_PLAN.checksPerDay} comprobaciones manuales al día. La programación diaria es de pago: mira los [precios](/pricing).` },
      { q: "¿Qué tan preciso es el resultado?", a: "Cada resultado muestra la ubicación, el dispositivo y la hora de la comprobación, y la posición refleja esos ajustes. Compara la URL, el dispositivo y la ubicación antes de interpretar una diferencia. Una búsqueda posterior puede dar otro orden." },
      { q: "¿Cómo sigo las posiciones locales?", a: "Elige un país para una comprobación rápida. Define una ciudad disponible en un proyecto guardado para comparar a nivel local. Usa la [cuadrícula de Maps](/google-maps-rank-tracker) para la visibilidad alrededor de un negocio." },
      { q: "¿Por qué difieren los resultados en móvil y ordenador?", a: "El diseño de los resultados y el orden pueden cambiar según el dispositivo. Compara la misma palabra clave en la misma ubicación en ambos dispositivos y mantén sus historiales separados." },
      { q: "¿Qué funciones de la SERP puedo ver?", a: "Busca las funciones detectadas, como fragmentos destacados, «Otras preguntas de los usuarios», vídeos y packs locales; los proyectos guardados también anotan si Google mostró una AI Overview. Una AI Overview de Google es distinta de la respuesta de un asistente de IA, que mide el [AI rank tracker](/ai-rank-tracker)." },
      { q: "¿Cómo sigo a la competencia?", a: "Haz la misma comprobación con el dominio de un competidor. Para un análisis más amplio, abre [Análisis de competidores](/competitor-analysis) y compara páginas y huecos de palabras clave; requiere un plan de pago." },
      { q: "¿Cada cuánto debo comprobar?", a: "Comprueba a mano cuando publiques un cambio o necesites una foto. Para la monitorización diaria automática, elige un plan de pago con créditos suficientes para tus palabras clave." },
      { q: "¿Puedo compartir mis informes de posiciones?", a: `Abre el [informe de ejemplo](${SAMPLE_HREF}) para ver el formato. Los planes de pago que lo incluyen permiten exportar a PDF o CSV o compartir un informe de solo lectura con un cliente.` },
      { q: "¿Qué datos guardáis?", a: "Los proyectos guardados contienen los dominios y palabras clave que eliges. Consulta la [política de privacidad](/privacy) para ver cómo tratamos tus datos, incluida la información de las comprobaciones puntuales." },
      { q: "¿En qué página de Google estoy?", a: "Usa tu posición orgánica. La posición 14 es el cuarto resultado después de los diez primeros orgánicos. Los anuncios, las funciones de búsqueda y los cambios de diseño hacen que el número de página sea poco fiable." },
      { q: "¿Por qué no puedo buscarme yo mismo?", a: "Puedes, pero tu historial, tu ubicación y la hora influyen en lo que ves. Si los resultados difieren, revisa el dominio, el país y el dispositivo y vuelve a buscar." },
    ],
  },
  cta: {
    badge: "Empieza ya",
    title: "Consulta tu posición en Google ahora",
    text: "Comprueba una palabra clave sin registrarte. Guárdala en un proyecto para comparar resultados futuros. Las comprobaciones diarias automáticas requieren un plan de pago.",
    check: "Comprobar una palabra clave",
    signup: "Empezar la prueba gratis",
    dashboard: "¿Ya tienes cuenta? Abrir el panel",
  },
  signupPath: "/es/signup",
  schema: {
    home: "Inicio",
    breadcrumb: "Rank Tracker",
    appName: "FreeSERP Rank Tracker gratis",
    appDescription: "Rank tracker online: consulta una posición en Google sin registrarte y guarda palabras clave en un proyecto para comparar su historial por país, ciudad y dispositivo.",
    offer: `Comprobaciones puntuales gratis y prueba gratis de ${FREE_PLAN.months} meses para palabras clave guardadas. Sin tarjeta.`,
    features: [
      "Comprobaciones de posición en Google sin registro",
      "Comprobaciones por país y proyectos por ciudad",
      "Resultados separados en móvil y ordenador",
      "URL que posiciona y funciones de la SERP detectadas",
      "Historial de posiciones de palabras clave guardadas",
      "Comprobaciones diarias y alertas en planes de pago",
    ],
    howToName: "Cómo usar un rank tracker online",
    howToDescription: "Comprueba una palabra clave ahora. Guárdala para crear un historial. Las comprobaciones diarias automáticas requieren un plan de pago.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
const PT: RankTrackerCopy = {
  meta: {
    title: "Rank Tracker grátis | Veja sua posição no Google",
    description: "Consulte sua posição no Google sem cadastro. Escolha o país e o dispositivo. Salve palavras-chave no teste de três meses. O acompanhamento diário é pago.",
    keywords: "rank tracker grátis, rank tracker gratis, monitoramento de posições grátis, posição no Google, verificar posição no Google, monitorar palavras-chave, rank tracker mobile",
  },
  hero: {
    h1: "Rank Tracker grátis",
    sub: "Veja em que posição do Google seu site está. Escolha o país e o dispositivo para ver sua posição sem cadastro. Salve palavras-chave com um teste grátis de três meses. O agendamento diário exige um plano pago.",
    breadcrumbHome: "Início",
    breadcrumb: "Rank Tracker",
    reportButton: "Ver relatório de exemplo",
    languages: "Também em",
    plansLink: "O que é grátis e o que é pago",
    compareLink: "Comparar rank trackers grátis",
    serpLink: "Ver a SERP completa do Google",
  },
  facts: [
    { value: `Top ${GUEST_RESULTS}`, label: "Posições numa verificação grátis" },
    { value: `${COUNTRY_COUNT} países`, label: "Verificações por país" },
    { value: "Celular + computador", label: "Resultados separados" },
    { value: "Sem cadastro", label: "Verificações avulsas" },
  ],
  form: {
    website: "Seu site",
    websitePlaceholder: "ex.: exemplo.com.br",
    keyword: "Palavra-chave",
    keywordPlaceholder: "ex.: tênis de corrida",
    keywordHint: "Verificações avulsas usam um país. Escolha a cidade dentro de um projeto salvo.",
    keywordIsUrl: "Isso é um site. Coloque em “Seu site” e aqui digite o que as pessoas pesquisam, ex.: “tênis de corrida”.",
    websiteRequired: "Digite seu site, ex.: exemplo.com.br.",
    keywordRequired: "Digite uma palavra-chave, ex.: “tênis de corrida”.",
    country: "País",
    device: "Dispositivo",
    desktop: "Computador",
    mobile: "Celular",
    checking: "Verificando…",
    sitTight: "Só um instante — verificando “{keyword}”… pode levar uns 20–30 segundos.",
  },
  submitLabel: "Ver minha posição",
  result: {
    locale: "pt-BR",
    position: "Sua posição no Google",
    rankingUrl: "URL que posiciona",
    noMatch: "Nenhuma correspondência nos primeiros {n} resultados orgânicos verificados. A página pode estar mais abaixo.",
    checked: "Verificado",
    save: "Salvar e acompanhar esta palavra-chave",
    trialTerms: `Teste grátis de ${FREE_PLAN.months} meses, sem cartão: ${FREE_PLAN.projects} projeto, ${FREE_PLAN.keywordsPerProject} palavras-chave, até ${FREE_PLAN.checksPerDay} verificações manuais por dia. Você confirma o projeto antes de salvar. O agendamento diário exige um plano pago.`,
    another: "Verificar outra palavra-chave",
    troubleshoot: "Por que meu site não aparece?",
    limit: "Você usou as verificações grátis de hoje.",
    resets: "Elas renovam {when}.",
    limitNext: "Salve palavras-chave com o teste grátis para continuar verificando, ou abra o relatório de exemplo.",
    error: "Não foi possível carregar os resultados. Tente de novo.",
    retry: "Tentar de novo",
  },
  demo: {
    title: "Experimente o rank tracker online",
    sub: "Escolha uma palavra-chave de exemplo para ver o histórico de posições. Troque de dispositivo ou de buscador para comparar resultados.",
  },
  steps: {
    title: "Como usar um rank tracker online",
    sub: "Verifique uma palavra-chave agora. Salve para criar um histórico. As verificações diárias automáticas exigem um plano pago.",
    items: [
      { label: "Ver posição", title: "Veja sua posição no Google", text: "Digite seu site e a palavra-chave, escolha país e dispositivo e faça uma verificação grátis. Sem conta.", alt: "Tela de verificação manual do FreeSERP com site, palavra-chave, país e dispositivo" },
      { label: "Salvar palavra-chave", title: "Salve a palavra-chave num projeto após o cadastro", text: "Cadastre-se e confirme o projeto. As configurações da sua verificação vão junto e nada é salvo até você confirmar.", alt: "Tela do FreeSERP para criar um projeto com um domínio e suas palavras-chave" },
      { label: "Local + dispositivo", title: "Escolha a localização e o dispositivo", text: "Defina o país ou uma cidade disponível, e computador ou celular, para que cada verificação salva compare a mesma coisa.", alt: "Tabela de palavras-chave salvas no FreeSERP filtrada por país e dispositivo" },
      { label: "Comparar histórico", title: "Compare o histórico e as páginas concorrentes", text: "Leia o histórico de cada palavra-chave e as páginas que posicionam perto da sua para decidir o que revisar.", alt: "Tela de concorrentes do FreeSERP com domínios que posicionam nas mesmas palavras-chave" },
      { label: "Diário + alertas", title: "Ative verificações diárias e alertas num plano pago", text: "Ative as verificações diárias agendadas e os alertas de mudança quando seu plano e seus créditos cobrirem.", alt: "Últimas movimentações no FreeSERP com as maiores altas e quedas" },
    ],
  },
  why: {
    title: "O que é monitoramento de posições de palavras-chave?",
    p1: "O monitoramento de posições registra onde uma página aparece numa busca ao longo do tempo. Compare a mesma palavra-chave, dispositivo e localização para ver o que mudou.",
    p2: "Uma verificação é uma foto. Um projeto salvo guarda cada resultado, então com as semanas você vê se uma melhoria funcionou, quando houve uma mudança e quais páginas passaram a sua.",
    note: "Só precisa [verificar a posição de um site](/website-ranking-checker) ou [ver todos os resultados do Google para uma palavra-chave](/serp-checker)? Essas ferramentas são grátis. Para acompanhar as posições, salve a palavra-chave num projeto.",
    items: [
      { title: "Por que sua própria busca no Google parece diferente", desc: "Seu histórico, o horário da busca, seu dispositivo e sua localização mudam o que o Google mostra. Compare verificações com as mesmas configurações em vez de uma busca manual.", alt: "rank tracker grátis — por que sua busca no Google parece diferente" },
      { title: "Verificações por país e projetos por cidade", desc: "Uma verificação avulsa usa um país. A cidade é uma configuração de um projeto salvo. Para visibilidade num bairro, use a grade do [rank tracker do Google Maps](/google-maps-rank-tracker).", alt: "rank tracker grátis — verificações por país e projetos por cidade" },
      { title: "Rank tracker mobile para o Google", desc: "Compare a mesma palavra-chave no celular e no computador. Mantenha históricos separados para que uma mudança num dispositivo não esconda a do outro.", alt: "rank tracker grátis — rank tracker mobile para o Google" },
      { title: "Até 100 posições orgânicas", desc: `A busca de um projeto salvo vai até 100 posições orgânicas, conforme o plano; uma verificação avulsa grátis lê o top ${GUEST_RESULTS}. A URL correspondente é registrada separada dos recursos da SERP.`, alt: "rank tracker grátis — posições orgânicas e URL que posiciona" },
      { title: "Histórico e alertas", desc: "Uma verificação é uma foto; o monitoramento é uma tendência. Os projetos guardam o histórico de cada palavra-chave. Monitoramento automático e alertas de mudança são pagos.", alt: "rank tracker grátis — histórico de posições e alertas pagos" },
    ],
  },
  useCases: {
    title: "Como as equipes usam um rank tracker do Google",
    sub: "Acompanhe um grupo de palavras-chave num projeto e use as mudanças de posição para decidir o que revisar em seguida.",
    items: [
      { title: "Freelancers", desc: "Compare as mudanças de 30 dias de cada palavra-chave dos clientes antes do relatório mensal. Exportação em PDF e CSV vem com os planos pagos.", alt: "rank tracker grátis — freelancers comparando mudanças de 30 dias" },
      { title: "Donos de empresas", desc: "Acompanhe as poucas páginas que trazem contatos e veja se as palavras-chave delas sobem ou caem a cada semana.", alt: "rank tracker grátis — empresas acompanhando as páginas que trazem contatos" },
      { title: "Agências", desc: "Dê a cada cliente um projeto e compartilhe um relatório somente leitura. Compartilhar e exportar depende do plano.", alt: "rank tracker grátis — agências compartilhando relatórios somente leitura" },
      { title: "Equipes locais", desc: "Compare projetos por cidade para as mesmas palavras-chave e use a [grade do Maps](/google-maps-rank-tracker) para a visibilidade por bairro.", alt: "rank tracker grátis — equipes locais comparando cidades" },
      { title: "Editores", desc: `Veja qual URL posiciona depois de uma atualização. Abra o [relatório de exemplo](${SAMPLE_HREF}) para ver como as mudanças aparecem.`, alt: "rank tracker grátis — editores verificando qual URL posiciona" },
      { title: "SEOs internos", desc: `Investigue quedas repentinas comparando dispositivos, localizações e as páginas acima da sua. Leia o [guia sobre mudanças de intenção de busca](${GUIDES.intent}).`, alt: "rank tracker grátis — SEOs investigando quedas repentinas" },
    ],
  },
  sampleReport: {
    eyebrow: "Relatório",
    title: "Veja um relatório de posições de exemplo",
    description:
      "Os dados de exemplo mostram como é o relatório de um projeto salvo: faixas de posição, mudanças de 1, 7 e 30 dias e os recursos detectados de cada palavra-chave. Ver o exemplo é diferente de criar o seu.",
    points: [
      "Palavras-chave por faixa de posição e posição média",
      "As que mais subiram e caíram em 7 dias",
      "Cada palavra-chave com a variação de 1, 7 e 30 dias",
      "Recursos da SERP detectados por palavra-chave",
    ],
    view: "Ver relatório de exemplo",
    download: "Abrir relatório para salvar em PDF",
    note: "Dados de exemplo, abre numa nova aba. Use “Download PDF” dentro do relatório para salvar. Relatórios, PDF e resumos por e-mail dos seus projetos exigem um plano pago.",
  },
  serpTracking: {
    title: "O que um rank tracker diário registra?",
    intro: "Nos planos pagos que incluem, nosso rastreador repete cada verificação agendada e salva a posição, a URL que posiciona e os recursos de busca detectados.",
    items: [
      { title: "Verificações diárias agendadas", text: `Cada palavra-chave agendada é verificada automaticamente todo dia. Exige um plano pago, a partir de US$ ${STARTER.price}/mês (Starter), e créditos suficientes.` },
      { title: "Histórico de posições", text: "A posição de cada dia fica guardada, para você ler a tendência de semanas e não uma foto só." },
      { title: "Mudanças de URL", text: "O tracker registra qual página sua posiciona a cada dia, para você notar quando o Google troca uma página por outra." },
      { title: "Recursos da SERP", text: "Trechos em destaque, “As pessoas também perguntam”, pacotes locais, vídeos e imagens são registrados quando aparecem, junto com se o Google mostrou uma AI Overview." },
      { title: "Posições dos concorrentes", text: "Veja os domínios que posicionam perto de você em cada palavra-chave e como se movem em relação a você." },
      { title: "Alertas de mudança", text: "Projetos pagos podem avisar quando uma palavra-chave passa do seu limite, sai da primeira página ou ganha um novo recurso da SERP." },
    ],
  },
  platforms: {
    title: "Acompanhe posições além da busca do Google",
    intro: "Buscadores, vídeos, grades locais e respostas de IA são medidos separadamente. Cada um guarda seus próprios resultados.",
    paid: "Recurso pago",
    note: "Uma AI Overview do Google é um recurso de busca. Uma citação na resposta de um assistente de IA é outra medida, com relatório próprio.",
    items: [
      { id: "bing", title: "Rank tracker do Bing", text: "Acompanhe a mesma palavra-chave no Bing e no Google separadamente. Compare as URLs e o histórico de cada buscador.", href: "/pricing", link: "Ver planos com Bing" },
      { title: "Rank tracker do Google Maps", text: "Veja como as posições locais variam numa grade ao redor do seu negócio. Compare os mesmos pontos entre varreduras.", href: "/google-maps-rank-tracker", link: "Abrir o rank tracker do Maps" },
      { title: "Rank tracker do YouTube", text: "Acompanhe onde seu vídeo aparece numa busca no YouTube. A URL do vídeo identifica o resultado.", href: "/youtube-rank-tracker", link: "Abrir o rank tracker do YouTube" },
      { title: "Acompanhamento de respostas de IA", text: "Veja se assistentes de IA mencionam sua marca ou citam seu site. A resposta e a fonte aparecem separadas das posições orgânicas.", href: "/ai-rank-tracker", link: "Abrir o AI rank tracker" },
    ],
  },
  plans: {
    title: "O que é grátis e quando preciso de um plano pago?",
    intro: "Uma verificação avulsa é grátis. Salvar palavras-chave inicia um teste grátis. As verificações diárias automáticas exigem um plano pago.",
    head: ["Acesso", "Preço e escopo", "Limites"],
    rows: [
      ["Visitante", "Verificação avulsa grátis no Google", `Sem conta nem cartão. ${GUEST_CHECKS_PER_DAY} verificações por dia, top ${GUEST_RESULTS}, um país e dispositivo por verificação.`],
      ["Teste grátis", `${FREE_PLAN.months} meses • US$ 0 • sem cartão`, `${FREE_PLAN.projects} projeto, ${FREE_PLAN.keywordsPerProject} palavras-chave salvas, até ${FREE_PLAN.checksPerDay} verificações manuais por dia. ${FREE_PLAN.monthlyCredits} créditos por mês a ${FREE_PLAN.creditsPerCheck} por palavra-chave = ${TRIAL_CHECKS} verificações por mês. O acesso termina após o mês ${FREE_PLAN.months}.`],
      ["Lite", `Só anual • US$ ${LITE_YEAR}/ano (equivale a US$ ${LITE_PLAN.annual}/mês)`, `${LITE_PLAN.credits} créditos por mês, que cobrem ${LITE_CHECKS} verificações. Não basta para acompanhar uma palavra-chave todo dia o mês inteiro.`],
      ["Starter", `US$ ${STARTER.price}/mês, ou US$ ${STARTER_YEAR}/ano no plano anual`, `${STARTER.credits} créditos por mês = ${STARTER_CHECKS} verificações, o bastante para ${STARTER_DAILY} palavras-chave diárias se todos os créditos forem para o acompanhamento.`],
    ],
    cta: "Ver minha posição",
    compare: "Comparar planos",
  },
  compare: {
    title: "Qual rank tracker grátis combina com seu fluxo de trabalho?",
    intro: "Ao escolher um rank tracker grátis, veja até onde ele busca e quais localizações cobre. Para monitoramento contínuo, compare com que frequência atualiza, quanto dura o acesso grátis e se dá para salvar resultados.",
    head: ["Ferramenta", "Consulta ou prévia grátis", "Localização e acesso", "Quando você precisa de histórico"],
    rows: [
      { tool: "FreeSERP", href: COMPARE_LINKS.freeserp, cells: [`Verificação avulsa da sua posição nos 50 primeiros resultados. Sem cadastro.`, `${COUNTRY_COUNT} países e dispositivos separados. A cidade fica nos projetos salvos.`, `Teste manual de ${FREE_PLAN.months} meses. Starter cobre ${STARTER_DAILY} palavras-chave diárias por US$ ${STARTER.price}/mês.`] },
      { tool: "Seobility", href: COMPARE_LINKS.seobility, cells: ["Mostra o top 20 com prévia dos trechos.", "A conta básica anuncia 5 verificações por dia. Opções nacionais e locais.", "Veja o plano para monitoramento agendado."] },
      { tool: "SEO Review Tools", href: COMPARE_LINKS.seoReviewTools, cells: ["Só a primeira página. Até 10 palavras-chave por consulta.", "Computador em 14 países e celular em 5. Sem consulta por cidade.", "Uma consulta com várias palavras-chave é uma foto."] },
      { tool: "Ahrefs", href: COMPARE_LINKS.ahrefs, cells: ["Consulta grátis de posição com uma visão do top 10.", "Escolha uma localização para ver os resultados concorrentes.", "O tracker pago deles é separado desta visão grátis."] },
      { tool: "SE Ranking", href: COMPARE_LINKS.seRankingChecker, cells: ["5 verificações grátis por dia no Google. Inclui opção de AI Overviews.", "Use os controles de país e dispositivo do verificador.", "O produto Position Tracking tem uma [página separada](" + COMPARE_LINKS.seRankingTracker + ")."] },
    ],
    reviewed: "Conforme a página oficial de cada ferramenta. Revisado em 15 dez 2026.",
  },
  guides: {
    title: "Guias para entender suas posições",
    items: [
      { title: "Impulso de posições (em inglês)", text: "Leia as mudanças de posição como tendência, não como um movimento isolado.", href: GUIDES.momentum },
      { title: "Mudanças de intenção de busca (em inglês)", text: "Por que o tipo de página que o Google posiciona pode mudar.", href: GUIDES.intent },
      { title: "Fatores de ranqueamento no Google Maps (em inglês)", text: "O que move as posições do pacote local e do Maps.", href: GUIDES.maps },
    ],
  },
  faq: {
    tag: "Perguntas frequentes",
    title: "Perguntas frequentes",
    intro: "Como verificar e acompanhar posições, o que é grátis e como ler os resultados. Ainda com dúvida? Escreva para support@freeserp.com.",
    items: [
      { q: "O que é monitoramento de posições de palavras-chave?", a: "Registra onde suas páginas aparecem em buscas escolhidas ao longo do tempo. Mantenha país, dispositivo e buscador iguais para ver como uma posição muda." },
      { q: "Como vejo minhas posições?", a: "Digite seu site e uma palavra-chave. Escolha país e dispositivo e clique em [Ver minha posição](#check). Você vê o resultado sem criar conta." },
      { q: "Preciso de um verificador ou de um rank tracker?", a: "Use um [verificador](/website-ranking-checker) para uma foto. Use um tracker para salvar posições ao longo do tempo; as verificações diárias automáticas exigem um plano pago. Para a lista completa de resultados, abra o [SERP checker](/serp-checker)." },
      { q: "O rank tracker é grátis mesmo?", a: `Verificações avulsas não precisam de conta (${GUEST_CHECKS_PER_DAY} por dia). O teste grátis de ${FREE_PLAN.months} meses inclui ${FREE_PLAN.projects} projeto, ${FREE_PLAN.keywordsPerProject} palavras-chave e ${TRIAL_CHECKS} verificações por mês, com até ${FREE_PLAN.checksPerDay} verificações manuais por dia. O agendamento diário é pago: veja os [preços](/pricing).` },
      { q: "Quão preciso é o resultado?", a: "Cada resultado mostra a localização, o dispositivo e o horário da verificação, e a posição reflete essas configurações. Compare a URL, o dispositivo e a localização antes de interpretar uma diferença. Uma busca posterior pode trazer outra ordem." },
      { q: "Como acompanho posições locais?", a: "Escolha um país para uma verificação rápida. Defina uma cidade disponível num projeto salvo para comparações locais. Use a [grade do Maps](/google-maps-rank-tracker) para a visibilidade ao redor de um negócio." },
      { q: "Por que os resultados no celular e no computador são diferentes?", a: "O layout dos resultados e a ordem podem mudar conforme o dispositivo. Compare a mesma palavra-chave na mesma localização nos dois dispositivos e mantenha os históricos separados." },
      { q: "Quais recursos da SERP posso ver?", a: "Procure os recursos detectados, como trechos em destaque, “As pessoas também perguntam”, vídeos e pacotes locais; os projetos salvos também anotam se o Google mostrou uma AI Overview. Uma AI Overview do Google é diferente da resposta de um assistente de IA, que o [AI rank tracker](/ai-rank-tracker) mede." },
      { q: "Como acompanho concorrentes?", a: "Faça a mesma verificação com o domínio de um concorrente. Para uma análise mais ampla, abra a [Análise de concorrentes](/competitor-analysis) e compare páginas e lacunas de palavras-chave; exige um plano pago." },
      { q: "Com que frequência devo verificar?", a: "Verifique manualmente quando publicar uma mudança ou precisar de uma foto. Para monitoramento diário automático, escolha um plano pago com créditos suficientes para suas palavras-chave." },
      { q: "Posso compartilhar meus relatórios de posições?", a: `Abra o [relatório de exemplo](${SAMPLE_HREF}) para ver o formato. Os planos pagos que incluem permitem exportar PDF ou CSV ou compartilhar um relatório somente leitura com um cliente.` },
      { q: "Quais dados vocês guardam?", a: "Os projetos salvos contêm os domínios e palavras-chave que você escolhe. Veja a [política de privacidade](/privacy) para saber como tratamos seus dados, inclusive as informações de verificações avulsas." },
      { q: "Em que página do Google estou?", a: "Use sua posição orgânica. A posição 14 é o quarto resultado depois dos dez primeiros orgânicos. Anúncios, recursos de busca e layouts que mudam tornam o número da página pouco confiável." },
      { q: "Por que não posso só pesquisar meu site?", a: "Pode, mas seu histórico, sua localização e o horário influenciam o que você vê. Se os resultados forem diferentes, confira o domínio, o país e o dispositivo e pesquise de novo." },
    ],
  },
  cta: {
    badge: "Comece agora",
    title: "Veja sua posição no Google agora",
    text: "Verifique uma palavra-chave sem cadastro. Salve num projeto para comparar resultados futuros. As verificações diárias automáticas exigem um plano pago.",
    check: "Verificar uma palavra-chave",
    signup: "Começar o teste grátis",
    dashboard: "Já tem conta? Abrir o painel",
  },
  signupPath: "/signup",
  schema: {
    home: "Início",
    breadcrumb: "Rank Tracker",
    appName: "FreeSERP Rank Tracker grátis",
    appDescription: "Rank tracker online: veja uma posição no Google sem cadastro e salve palavras-chave num projeto para comparar o histórico por país, cidade e dispositivo.",
    offer: `Verificações avulsas grátis e teste grátis de ${FREE_PLAN.months} meses para palavras-chave salvas. Sem cartão.`,
    features: [
      "Verificações de posição no Google sem cadastro",
      "Verificações por país e projetos por cidade",
      "Resultados separados no celular e no computador",
      "URL que posiciona e recursos da SERP detectados",
      "Histórico de posições das palavras-chave salvas",
      "Verificações diárias e alertas nos planos pagos",
    ],
    howToName: "Como usar um rank tracker online",
    howToDescription: "Verifique uma palavra-chave agora. Salve para criar um histórico. As verificações diárias automáticas exigem um plano pago.",
  },
};

export const RANK_TRACKER_COPY: Record<Lang, RankTrackerCopy> = { en: EN, es: ES, pt: PT };

/** The four JSON-LD blocks for a language, built from the same copy the page shows. */
export function rankTrackerSchemas(lang: Lang) {
  const c = RANK_TRACKER_COPY[lang];
  const url = pageUrl(lang);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.schema.home, item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: c.schema.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: c.schema.appName,
      description: c.schema.appDescription,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser",
      inLanguage: HREFLANG[lang],
      url,
      // The free check and the free trial only: no $0 price on the paid schedule.
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: c.schema.offer },
      featureList: c.schema.features,
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: c.schema.howToName,
      description: c.schema.howToDescription,
      step: c.steps.items.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.text,
        url: `${url}#step-${i + 1}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: HREFLANG[lang],
      mainEntity: c.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];
}
