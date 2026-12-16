import { ALL_LOCATIONS } from "@/components/site/locations";

/**
 * The anonymous allowance, in one place for the hero, form, FAQ and comparison.
 * Mirrors anonymousCheckDailyLimiter (limit 2 per IP per 24 h) and the public
 * /api/check depth (10) in freeserp-backend-v2: change them together. The live
 * counter under the form reads the real numbers from the RateLimit header.
 */
export const GUEST_CHECKS_PER_DAY = 2;
export const GUEST_RESULTS = 10;
/** Countries in the location menu, each validated against the backend's SUPPORTED_LOCATIONS. */
export const COUNTRY_COUNT = ALL_LOCATIONS.length;

export const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "India",
  "Germany",
  "France",
  "Spain",
  "Italy",
  "Netherlands",
  "Brazil",
  "Mexico",
  "Japan",
  "South Korea",
  "Singapore",
  "United Arab Emirates",
  "South Africa",
  "Nigeria",
];

// `img` is optional — bullets with one show the icon in place of the number
// badge. `alt` must begin with "serp-checker" followed by a feature phrase.
export type ReportBullet = {
  n: string;
  title: string;
  desc: string;
  img?: string;
  alt?: string;
};

export const REPORT_BULLETS: ReportBullet[] = [
  { n: "01", title: "Your Exact Ranking Position", desc: "Get your exact ranking position in Google's top 100, with the ranking URL highlighted.", img: "/serp-image/bullseye-arrow.png", alt: "serp-checker — your exact Google ranking position" },
  { n: "02", title: "Top 10 Competitors",          desc: "Check the top 10 competitors ranking above you and their page titles.", img: "/serp-image/trophy.png", alt: "serp-checker — top 10 competitors ranking above you" },
  { n: "03", title: "SERP Features Present",       desc: "Featured snippets, PAA boxes, image carousels, video, local pack, and ads — all detected automatically.", img: "/serp-image/layers.png", alt: "serp-checker — SERP features detected automatically" },
  { n: "04", title: "Historical Position",         desc: "Track historical position information for any keyword you've saved, with its full rank history.", img: "/serp-image/pending.png", alt: "serp-checker — historical ranking position over time" },
  { n: "05", title: "Improve Rank Feature",        desc: "Analyze your competitors' ranking pages and get customized AI plans to improve your SERP ranking.", img: "/serp-image/sparkles.png", alt: "serp-checker — AI plans to improve your SERP ranking" },
];

// `img`/`alt` are optional — callouts with an image show the icon to the
// left of the text. `alt` must begin with "serp-checker".
export type WhyCallout = {
  title: string;
  desc: string;
  img?: string;
  alt?: string;
  /** Concrete next actions shown under the card text. */
  links?: { text: string; href: string }[];
};

export const WHY_CALLOUTS: WhyCallout[] = [
  {
    title: "Mobile vs desktop",
    desc: "Keep the country and keyword fixed and switch devices. Check whether the ranking page or the features above it change.",
    img: "/serp-image/eye.png",
    alt: "serp-checker — mobile and desktop Google results can differ",
    links: [{ text: "Run a mobile check", href: "#checker" }],
  },
  {
    title: "Country vs city",
    desc: `This checker reads results for a whole country (${COUNTRY_COUNT} supported). For local intent, check a city separately.`,
    img: "/serp-image/globes.png",
    alt: "serp-checker — country-level results differ from city results",
    links: [
      { text: "Track rankings by city", href: "/rank-tracker" },
      { text: "See Maps grid rankings", href: "/google-maps-rank-tracker" },
    ],
  },
  {
    title: "Top 100 vs page one",
    desc: `Page one is only the first ten listings, and the free check shows that page. To see which of your URLs sit between 11 and 100, track the keyword.`,
    img: "/serp-image/bars-sort.png",
    alt: "serp-checker — page one results versus the top 100",
    links: [{ text: "Track this keyword", href: "/rank-tracker" }],
  },
];

export type CompareRow = { feature: string; ours: string; mid: string; light: string };
export const COMPARE_ROWS: CompareRow[] = [
  { feature: "Live SERP check",            ours: "From $9/mo (120/mo)",    mid: "$99–$249/mo", light: "Free, limited per day" },
  { feature: "Top 100 results",            ours: "Yes",                     mid: "Yes",         light: "Top 50" },
  { feature: "Country + device targeting", ours: "Yes",                     mid: "Yes",         light: "Limited" },
  { feature: "Saved keyword tracking",     ours: "10 free, unlimited paid", mid: "500–10,000",  light: "25 free" },
  { feature: "Competitor crawl",           ours: "Yes (from $9/mo)",       mid: "Yes (paid)",  light: "No" },
  { feature: "AI recommendations",         ours: "Unlimited (from $9/mo)", mid: "No",          light: "No" },
  { feature: "Signup required",            ours: "No",                      mid: "Yes",         light: "Optional" },
];

export type Step = {
  n: string;
  label: string;
  route: string;
  title: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  /** Visible step text under the carousel (rank-tracker). */
  text?: string;
};

export const STEPS: Step[] = [
  {
    n: "01",
    label: "Create project",
    route: "/dashboard/projects",
    title: "Create a project for the domain you want to track",    
    src: "/serp-checker/step-1-create-project.png",
    alt: "FreeSERP serp-checker step 1 — creating a new project to track a domain across Google rankings",
    w: 1440,
    h: 751,
  },
  {
    n: "02",
    label: "Track keywords",
    route: "/dashboard/keywords",
    title: "Watch your keywords ranked, ranked daily",    
    src: "/serp-checker/step-2-track-keywords.png",
    alt: "FreeSERP serp-checker step 2 — tracked keywords table with positions, change deltas, volume and SERP features",
    w: 1438,
    h: 752,
  },
  {
    n: "03",
    label: "Spy on competitors",
    route: "/dashboard/competitor-analysis",
    title: "Spy on competitors who outrank you",    
    src: "/serp-checker/step-3-competitor-spy.png",
    alt: "FreeSERP serp-checker step 3 — competitor spy dashboard showing shared keywords, content gaps and competing domains",
    w: 1436,
    h: 751,
  },
  {
    n: "04",
    label: "One-off check",
    route: "/serp-checker",
    title: "Run a one-off SERP check, anytime",    
    src: "/serp-checker/step-4-run-serp-check.png",
    alt: "FreeSERP serp-checker step 4 — one-off SERP Checker tool with domain, keyword, country and device inputs",
    w: 1430,
    h: 749,
  },
  {
    n: "05",
    label: "Catch movements",
    route: "/dashboard",
    title: "Catch every movement before your client does",    
    src: "/serp-checker/step-5-monitor-movements.png",
    alt: "FreeSERP serp-checker step 5 — latest movements feed with biggest rank gains and drops over 24 hours",
    w: 1431,
    h: 747,
  },
];

// `img`/`alt` are optional — use cases with an image show the icon instead
// of the default sparkle. `alt` must begin with "serp-checker".
export type UseCase = {
  title: string;
  desc: string;
  img?: string;
  alt?: string;
};

export const USE_CASES: UseCase[] = [
  { title: "Find the page that ranks",   desc: "Add your domain to see which URL appears first. Check whether it’s the page you wanted Google to show.", img: "/serp-image/bullseye-arrow.png", alt: "serp-checker — find the page that ranks for your keyword" },
  { title: "See who ranks above you",    desc: "Open the results above yours. Are they product pages, guides or comparison articles? That tells you which formats compete for the query.", img: "/serp-image/trophy.png", alt: "serp-checker — see who ranks above you on Google" },
  { title: "Compare mobile and desktop", desc: "Run the same keyword in the same country on each device. Check whether the ranking page or the features above it change.", img: "/serp-image/layers.png", alt: "serp-checker — compare mobile and desktop Google results" },
];

/** "How to check your Google SERP ranking" — the visible steps and the HowTo schema share this. */
export const CHECK_STEPS = [
  { id: "enter-keywords", n: "01", name: "Enter your keyword",         text: "Type the keyword you want to check. Add your domain if you want to highlight your pages." },
  { id: "choose-device",  n: "02", name: "Choose country and device",  text: "Select a country, then choose mobile or desktop. Click “Check Google SERP”." },
  { id: "read-results",   n: "03", name: "Read the results",           text: `Review the top ${GUEST_RESULTS} organic results for your keyword. See which pages rank above yours and which features appear.` },
];

/** "Free SERP checkers compared" — public facts from each tool's own page, reviewed on REVIEW_DATE. Recheck quarterly. */
export const COMPARISON_REVIEW_DATE = "15 Dec 2026";
export const CHECKER_COMPARISON = [
  { tool: "FreeSERP", href: "https://freeserp.com/serp-checker", result: `Top ${GUEST_RESULTS} organic results. Choose from ${COUNTRY_COUNT} countries and desktop or mobile.`, useful: "Finding your URL and the pages that outrank it.", limit: `${GUEST_CHECKS_PER_DAY} free checks a day without sign-up, one keyword per check.` },
  { tool: "Ahrefs SERP Checker", href: "https://ahrefs.com/serp-checker", result: "Top 10 results with SEO metrics.", useful: "Reviewing links, traffic estimates and difficulty.", limit: "Free top 10 check. Site Explorer reports are a separate paid product." },
  { tool: "Semrush SERP Checker", href: "https://www.semrush.com/free-tools/serp-checker/", result: "Top 10 organic Google results for the selected search.", useful: "Inspecting ranking pages and opening Google results.", limit: "The free SERP checker is separate from paid tracking." },
  { tool: "WhatsMySerp", href: "https://whatsmyserp.com/serp-check", result: "Top 100 Google results and multiple keywords.", useful: "Checking multiple terms and comparing locations.", limit: "Advertises 10 free checks per day." },
  { tool: "SerpRobot", href: "https://www.serprobot.com/", result: "Up to 10 keywords plus a domain and competitor inputs.", useful: "Comparing domains for the same search terms.", limit: "Ten keywords per submission, which is a per-check limit, not a daily one." },
  { tool: "SE Ranking", href: "https://seranking.com/serp-checker.html", result: "The public form offers top 3 or top 5 analysis.", useful: "Previewing a short list of competing pages.", limit: "Advanced analyzer metrics are part of the paid tool, not the public form." },
  { tool: "SerpWatch", href: "https://serpwatch.io/serp-checker/", result: "Multiple keyword fields and location and device controls.", useful: "Running several searches with a visible daily counter.", limit: "The public form displays five searches for the day." },
];

/** "SERP checker vs rank tracker" decision table. */
export const DECISION_ROWS = [
  { choose: "SERP checker", want: "A current list of results for a search.",          action: "Check Google SERP",  href: "#checker" },
  { choose: "Rank tracker", want: "Saved positions, history or city-level tracking.", action: "Track this keyword", href: "/rank-tracker" },
  { choose: "Maps grid",    want: "Local visibility across a neighborhood.",          action: "View Maps grid",     href: "/google-maps-rank-tracker" },
];

/** An answer: plain text with inline links. The FAQ section and FAQPage schema both render from it. */
export type RichText = (string | { text: string; href: string })[];
export const plainText = (parts: RichText) => parts.map((p) => (typeof p === "string" ? p : p.text)).join("");

export const FAQ_ITEMS: { q: string; a: RichText }[] = [
  {
    q: "How do I check my Google SERP position?",
    a: ["Enter a keyword, add your domain and select a country and device. Click “Check Google SERP”. The highlighted result shows your highest organic position and the page that ranks."],
  },
  {
    q: "Can I check SERP rankings for free?",
    a: [`Yes. You can run ${GUEST_CHECKS_PER_DAY} free checks per day without an account or a credit card. Each check covers one keyword, one country and one device. See `, { text: "pricing", href: "/pricing" }, " for separate account limits."],
  },
  {
    q: "Can I check multiple keywords at once?",
    a: ["Not in one free check. Each check covers one keyword, so run a new check for each term. To follow several keywords together, add them to a project in ", { text: "Rank Tracker", href: "/rank-tracker" }, "."],
  },
  {
    q: "What metrics does the SERP checker show?",
    a: ["Each listing includes its organic position, page title, URL and snippet when available. You can also see the time, device, country, any detected search features, such as AI Overviews or local packs, and a keyword difficulty score when one is available."],
  },
  {
    q: "Why are my Google results different?",
    a: ["Results can vary with your location, device, search history and the time of the search. This check shows a snapshot for your chosen settings. It can differ from a search in your own browser."],
  },
  {
    q: "How can I reduce personalization?",
    a: ["Choose the same country and device for each check. Compare results taken close together. A private browser window alone won’t remove differences caused by location or timing."],
  },
  {
    q: "How do I use the mobile SERP checker?",
    a: ["Select Mobile before running your check. To compare desktop rankings, keep the keyword and country the same, then run a second check with Desktop selected. Each run uses one of your free checks."],
  },
  {
    q: "Can I check a specific city?",
    a: [`The checker works at country level. Choose one of the ${COUNTRY_COUNT} supported countries from the menu. Use `, { text: "Rank Tracker", href: "/rank-tracker" }, " for a city or the ", { text: "Google Maps Rank Tracker", href: "/google-maps-rank-tracker" }, " to compare nearby locations."],
  },
  {
    q: "Can I compare my site with competitors?",
    a: ["Yes. Look at the pages above your domain for each keyword, or add a competitor’s domain to highlight it in the same results. For a broader comparison of the websites, open ", { text: "Competitor Analysis", href: "/competitor-analysis" }, "."],
  },
  {
    q: "Why is my position lower than expected or missing?",
    a: [`Check which URL ranks and whether its format matches the leading pages. “No match” means we didn’t find the domain within the results checked (up to the top ${GUEST_RESULTS} on a free check). The page may rank beyond that range. One check can’t explain a ranking drop: compare several checks taken with the same settings.`],
  },
  {
    q: "How often should I check my rankings?",
    a: ["Use the checker when you want a fresh snapshot. To see daily changes and keep a history for the same keywords, set up a project in ", { text: "Rank Tracker", href: "/rank-tracker" }, "."],
  },
  {
    q: "Do I need to save my search?",
    a: ["You can view the results without creating a project. If you decide to track a keyword, you can save it during setup. See our ", { text: "privacy policy", href: "/privacy" }, " for details about data handling."],
  },
];

const PAGE_URL = "https://freeserp.com/serp-checker";

export const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://freeserp.com/" },
    { "@type": "ListItem", position: 2, name: "Free SERP Checker", item: PAGE_URL },
  ],
};

export const SOFTWARE_APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free SERP Checker",
  description:
    "Check a keyword's Google ranking for your website. Choose a country and mobile or desktop results.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web browser",
  url: PAGE_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const HOWTO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to check your Google SERP ranking",
  step: CHECK_STEPS.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.text,
    url: `${PAGE_URL}#${s.id}`,
  })),
};

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}/#faq`,
  mainEntity: FAQ_ITEMS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
  })),
};
