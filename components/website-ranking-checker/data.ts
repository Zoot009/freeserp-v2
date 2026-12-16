// Every word on /website-ranking-checker (redlined 15 Dec 2026). Numbers come
// from the same constants the form and /pricing use: the guest allowance and
// lookup depth (serp-checker/data) and the supported-country list.
import { COUNTRY_COUNT, GUEST_CHECKS_PER_DAY, GUEST_RESULTS } from "@/components/serp-checker/data";

const PAGE_URL = "https://freeserp.com/website-ranking-checker";

/** Inline links are written [text](/path) and rendered by RichText. */
export type Block = { id: string; title: string; img: string; alt: string; paras: string[]; list?: string[] };

export const SPEC_STRIP = [
  { value: `Top ${GUEST_RESULTS}`, label: "Organic positions searched" },
  { value: `${COUNTRY_COUNT} countries`, label: "Select one per check" },
  { value: "Mobile or desktop", label: "Separate results" },
  { value: "No sign-up", label: "One-off Google check" },
];

/** "Website ranking checker specifications" */
export const SPECS = [
  ["Search context", "A live Google lookup for the domain, keyword, country and device you select. Each result shows when it ran."],
  ["Result depth", `Searches the top ${GUEST_RESULTS} organic positions on a free check. You see the ranking URL and the pages above it. If fewer results come back, the result says how many were checked.`],
  ["Supported countries", `${COUNTRY_COUNT} countries, one per check. Results are country-level, not city-level.`],
  ["Mobile and desktop", "One device per check. Run a second check to compare the other device."],
  ["Free allowance", `No account or card. ${GUEST_CHECKS_PER_DAY} free checks a day; the form shows how many are left and when they reset.`],
  ["Keywords per check", "One keyword per check."],
];

/** The three steps of a one-off check (visible cards and HowTo markup). */
export const CHECK_STEPS = [
  { id: "enter-website", title: "Enter your website or a competitor’s domain", text: "Type the domain whose ranking you want to check: yours, a client’s or a competitor’s." },
  { id: "keyword-country-device", title: "Enter a keyword and select a country and device", text: "Type the search term, choose one of the supported countries and pick desktop or mobile." },
  { id: "check-ranking", title: "Click “Check my website ranking” and open the URL that ranks", text: "Read your position, open the page Google ranked and look at the results above it." },
];

/** "Why does my ranking look different on Google?" — page 13 troubleshooting. */
export const TROUBLESHOOT = {
  intro:
    "Search results depend on when, where and how you search. Your own browser adds personalization from your history and account, so a manual search and a checker can disagree without either being wrong.",
  steps: [
    "Match the keyword, country, device and time. Verify which domain and URL the checker actually found.",
    "Compare in a private window, and use Google’s option to see results without personalization if it is shown. An optional test is to add &pws=0 to an existing Google search URL. Location, timing and device can still change the result.",
    "Count organic results separately from ads, local packs and AI answers. Compare the same filters in [Search Console](/search-console), remembering that its position is [averaged across impressions](https://support.google.com/webmasters/answer/7042828).",
  ],
};

/** "What does website ranking mean?" — three different measurements. */
export const RANK_MEANINGS = [
  { title: "Keyword position", text: "“Where does my page rank for this query?” A specific URL may appear at #7 for one search and be absent for another.", link: "Check a keyword position", href: "#check" },
  { title: "Global popularity", text: "“How popular is this domain overall?” Lists such as Tranco compare domains across several traffic sources. Search Console measures traffic from Google to your own site.", link: "Tranco domain list (external)", href: "https://tranco-list.eu/" },
  { title: "Domain authority", text: "“How strong is this domain relative to a rival?” Compare third-party authority and link metrics. These scores are separate from Google positions.", link: "Competitor analysis", href: "/competitor-analysis" },
];

/** Historical mobile CTR by organic position (SISTRIX, 2020). A benchmark, not a forecast. */
export const CTR_BENCHMARK = {
  rows: [
    { pos: "#1", pct: 28.5 },
    { pos: "#2", pct: 15.7 },
    { pos: "#3", pct: 11 },
    { pos: "#10", pct: 2.5 },
  ],
  note: "Higher listings often earn more clicks. These figures come from a 2020 mobile study. Your own click rate depends on the query, brand, ads, search features and page layout. Compare similar searches in Search Console.",
  source: { text: "SISTRIX mobile CTR study, 2020", href: "https://www.sistrix.com/ask-sistrix/data-studies/these-are-the-ctrs-for-various-types-of-google-search-result/" },
};

/** The explanation blocks, in the redlined page order after "What does website ranking mean?". */
export const FEATURE_BLOCKS: Block[] = [
  {
    id: "free",
    title: "Is this website ranking checker free?",
    img: "/serp-image/sparkles.png",
    alt: "website-ranking-checker — free website ranking check",
    paras: [
      `Yes. You can run ${GUEST_CHECKS_PER_DAY} checks a day without an account or a card, and the form shows how many are left.`,
      "Account terms are separate: saving keywords starts a free trial, and automatic daily checks need a paid plan. See [pricing](/pricing) for the details. To keep results, [save keywords and compare rankings over time](/rank-tracker). Automatic daily checks are paid.",
    ],
  },
  {
    id: "country-device",
    title: "Compare Google rankings by country and device",
    img: "/serp-image/globes.png",
    alt: "website-ranking-checker — compare rankings by country and device",
    paras: [
      "A page can rank differently in the US and the UK. Keep the keyword and device the same to compare countries, or keep the country fixed to compare devices.",
      `Choose one of ${COUNTRY_COUNT} supported countries and desktop or mobile before each check. Each rerun with a different country or device is a new check and uses another one of your free checks.`,
    ],
  },
  {
    id: "competitor",
    title: "Check a competitor’s website ranking",
    img: "/serp-image/bullseye-arrow.png",
    alt: "website-ranking-checker — check a competitor's ranking",
    paras: [
      "Enter the competitor’s domain and use the same keyword, country and device as your own check, so the two results are comparable.",
      `The checker looks for that one domain within the results it checks (the top ${GUEST_RESULTS} on a free check) and shows the best matching URL. It doesn’t list every result: [view the full results](/serp-checker) in the SERP checker, or [compare competing pages](/competitor-analysis) in Competitor Analysis.`,
    ],
  },
  {
    id: "drop",
    title: "Why did my website ranking drop?",
    img: "/serp-image/bars-sort.png",
    alt: "website-ranking-checker — investigate a ranking drop",
    paras: ["Compare equivalent checks (same keyword, country, device and similar time) before diagnosing a loss. Then work through the case that fits:"],
    list: [
      "One page fell: inspect changes to its content or whether the ranking URL changed.",
      "Many pages fell: check indexing, redirects and recent releases.",
      "Only one market changed: confirm the country, device and dates.",
      "Review the results for new competitors and search features above you.",
    ],
  },
  {
    id: "improve",
    title: "How to improve your website ranking",
    img: "/serp-image/trophy.png",
    alt: "website-ranking-checker — improve your website ranking",
    paras: ["There is no guaranteed ranking gain, but these steps address the usual causes:"],
    list: [
      "Match search intent: compare your page with the format of the pages that rank.",
      "Verify the page that ranks is the one you want Google to show.",
      "Review the competing pages above yours for depth, freshness and usefulness.",
      "Fix crawl and internal-link issues; a [site audit](/site-audit) lists them.",
    ],
  },
  {
    id: "ai-overviews",
    title: "Does Google cite your site in AI Overviews?",
    img: "/serp-image/question.png",
    alt: "website-ranking-checker — AI Overview citations",
    paras: [
      "An organic position and an AI Overview citation are different signals: a page can rank #3 and not be cited, or be cited without ranking on page one. This checker reports the organic position only.",
      "To follow AI answers over time, [monitor AI answers](/ai-rank-tracker). To find what limits your visibility in AI search, [audit AI visibility](/aeo-geo-audit).",
    ],
  },
];

export const WHO_USES = [
  { title: "Freelancers", desc: "Show a client which page ranks for a target query.", img: "/serp-image/user.png", alt: "website-ranking-checker — freelancers showing a client which page ranks" },
  { title: "Business owners", desc: "Check which service page appears on mobile in your market.", img: "/serp-image/home.png", alt: "website-ranking-checker — business owners checking mobile results" },
  { title: "Agencies", desc: "Compare a prospect’s ranking URL with the pages above it before an audit.", img: "/serp-image/briefcase.png", alt: "website-ranking-checker — agencies comparing a prospect's ranking URL" },
];

export const GUIDES = [
  { title: "Search intent changes", href: "/blog/search-intent-drift-freeserp-analysis" },
  { title: "Ranking momentum", href: "/blog/ranking-momentum-freeserp-guide" },
  { title: "Local ranking factors", href: "/blog/google-maps-ranking-factors-freeserp" },
];

export const FAQ_ITEMS = [
  { q: "How do I check where my website ranks on Google?", a: "Enter your website and a keyword, choose a country and device, then select [Check my website ranking](#check). Look for your position and the URL Google ranked." },
  { q: "Is this website ranking checker free?", a: "Yes. Check a keyword without signing up or adding a card. The form shows your remaining free checks. Saved tracking has separate plan limits: see [pricing](/pricing)." },
  { q: "Why doesn’t my ranking match my own search?", a: "Time, location, device and personalization can affect results. Match the settings and compare the same URL. See the [troubleshooting steps](#troubleshooting) above." },
  { q: "Is Search Console average position the same?", a: "No. Search Console averages positions across impressions in the selected period. This checker shows one snapshot for the settings you picked." },
  { q: "Can I check another country or use mobile?", a: `Yes. Select one of the ${COUNTRY_COUNT} supported countries and choose Mobile or Desktop. Run a separate check to compare another market or device.` },
  { q: "Why did my website ranking drop?", a: "Compare the ranking URL and competing pages first. If many terms dropped, check indexing, redirects and recent site changes. Confirm the same search settings were used. See [why rankings drop](#drop)." },
  { q: "What affects my website ranking?", a: "Relevance, accessible pages, useful content and links can all matter. Compare the pages above yours to see what searchers may be looking for." },
  { q: "How long does it take to rank on Google?", a: "There is no fixed timeline. Check whether Google has indexed the page, then compare similar searches over time as content and competition change." },
  { q: "What mistakes hurt rankings?", a: "Common issues include blocking crawlers, splitting the same topic across similar pages and writing content that misses the reason for the search." },
  { q: "Can I check a competitor’s website?", a: "Yes. Enter the competitor’s domain and use the same keyword, country and device. Compare the URL and position with your result." },
  { q: "Do you store my data?", a: "You can run a check without creating a project. If you save keywords, they become part of your project. See the [privacy policy](/privacy) for data handling and retention." },
  { q: "What page of Google am I on?", a: "Position 14 means 13 organic listings appear above you. A rough ten-results-per-page estimate puts you on page two. Actual layouts and pagination vary." },
  { q: "How often should I check my ranking?", a: "Check after an important change or during a regular review. Use [Rank Tracker](/rank-tracker) to save a history. Automated daily checks require a paid plan." },
  { q: "Can I check keyword rankings in Google Analytics?", a: "Link Search Console to GA4 and open the Google Organic Search Queries report for Search Console metrics. Use this checker for a live position in one location." },
  { q: "Can I check several keywords at once?", a: "For now, check one keyword per search." },
  { q: "Is this a website global ranking checker?", a: "This tool checks your Google position for a specific keyword. Global popularity rankings compare domains across a separate dataset, such as Tranco." },
];

const plain = (t: string) => t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");

export const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://freeserp.com/" },
    { "@type": "ListItem", position: 2, name: "Website Ranking Checker", item: PAGE_URL },
  ],
};

export const SOFTWARE_APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Free Website Ranking Checker",
  description: "Find a website’s Google position for a keyword, the page that ranks and the sites above it. Choose a country and mobile or desktop. No sign-up.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web browser",
  url: PAGE_URL,
  // The public checker only.
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const HOWTO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to check your website ranking on Google",
  step: CHECK_STEPS.map((st, n) => ({
    "@type": "HowToStep",
    position: n + 1,
    name: st.title,
    text: st.text,
    url: `${PAGE_URL}#${st.id}`,
  })),
};

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
  })),
};
