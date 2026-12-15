import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  CalendarPlus,
  Camera,
  Check,
  ChevronDown,
  Globe,
  History,
  LayoutGrid,
  Lock,
  MapPin,
  MessageSquareWarning,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  Store,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/landing/ui/Logo";
import { TESTIMONIALS } from "@/components/home/data";
import { CREDIT_PLANS } from "@/app/pricing/PricingPlans";
import { Cta } from "./Cta";
import { SignupPopup } from "./SignupPopup";
// Same `.cmpa-` design system as /competitor-analysis, imported rather than
// copied so the ad pages share one theme. maps.css adds this page's visuals.
import "../competitor-analysis/ads.css";
import "./maps.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { DemoSection } from "@/components/demos/DemoSection";
import { GbpAuditDemo } from "@/components/demos/GbpAuditDemo";
import { withSeoMeta } from "@/lib/seoMeta";

/**
 * /google-maps-audit — paid-acquisition landing page for the Google Maps
 * (Business Profile) audit.
 *
 * Every claim is taken from freeserp-backend-v2/src/modules/gbp-audit:
 * report.ts (51 scored checks, +1 business-status check when Google shows the
 * business closed, +7 unscored manual ones, in 8 categories, weighted citations 30 / profile 14 /
 * reviews 14 / visibility 11 / keywords 11 / website 9 / engagement 6 /
 * photos 5 — the tiles below group them, pass 1 / warn ½ / fail 0, "Not
 * verified" checks left out of the score, the 30-day plan's three phases),
 * citations.ts (local citation directories, for you and the top competitors),
 * gridScan.ts (3×3 grid, 1 km to the edge), gbpCache.ts (50 newest reviews,
 * 10-day shared cache), credits/catalog.ts ((12 + 7 for the grid) × 5 = 95),
 * billing/spendGate.ts and the frontend's section score bands.
 * Things the tool does NOT do — sentiment, AI writing, share links, CSV,
 * letter grades — are deliberately never mentioned.
 *
 * The map, bento tiles, competitor rows and plan tasks are illustrative mock
 * ups built in HTML/CSS (no screenshot exists for this tool) and each carries
 * an "Example" badge.
 */

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const TITLE = "Google Business Profile Audit (GMB Audit): 50+ Checks | FreeSERP";
const DESCRIPTION =
  "Audit any Google Business Profile (GMB) from a Maps link: 50+ checks, a 3×3 local rank grid, your top Maps competitors and a 30-day fix plan. No Google sign-in needed.";

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Google Business Profile audit",
    "Google Business Profile audit tool",
    "GMB audit",
    "GMB audit tool",
    "GBP audit",
    "Google My Business audit",
    "Maps audit",
    "Google Maps audit",
    "why is my business not showing up on Google Maps",
    "Google local pack",
    "local pack ranking factors",
    "local SEO audit",
    "Google Maps ranking",
    "local rank grid",
    "local citations",
    "NAP consistency",
    "Google reviews",
  ],
  alternates: { canonical: "/google-maps-audit" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/google-maps-audit",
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
  return withSeoMeta("/google-maps-audit", baseMetadata);
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT
   ══════════════════════════════════════════════════════════════════════════ */

const HERO_POINTS = [
  "50+ checks on the Business Profile",
  "A 3×3 rank grid around the business",
  "Compared with your top local competitors",
  "A 30-day plan, in order of impact",
];

/**
 * The example grid, row by row. `null` is "not in the top 20" and the centre
 * cell is the business itself. Figures quoted elsewhere on the page (top 3 at
 * 4 of 9, average 5.3) are computed from this, not typed separately.
 */
const GRID: (number | null)[] = [1, 2, 4, 3, 2, 7, 9, 14, null];
const GRID_X = [20, 50, 80];
const GRID_Y = [19, 50, 81];
const found = GRID.filter((r): r is number => r !== null);
const TOP3 = found.filter((r) => r <= 3).length;
const AVG = (found.reduce((a, b) => a + b, 0) / found.length).toFixed(1);

const tier = (r: number | null) => (r === null ? "t0" : r <= 3 ? "t1" : r <= 10 ? "t2" : "t3");

type Status = "pass" | "warn" | "fail";

const PROFILE_ROWS: { label: string; note?: string; s: Status }[] = [
  { label: "Profile claimed", s: "pass" },
  { label: "Primary category", note: "Dentist", s: "pass" },
  { label: "Additional categories", note: "none set", s: "fail" },
  { label: "Description", note: "182 / 250 characters", s: "warn" },
  { label: "Opening hours", s: "pass" },
  { label: "Attributes", note: "3 of 5", s: "warn" },
];

const STARS = [
  { n: 5, w: 72 },
  { n: 4, w: 15 },
  { n: 3, w: 6 },
  { n: 2, w: 3 },
  { n: 1, w: 4 },
];

/**
 * The scoring rubric, straight from gbp-audit/report.ts: CATEGORY_WEIGHTS,
 * the number of scored checks per category (manual checks have weight 0) and
 * one real check's pass / warn / fail thresholds as the example. The score bar
 * and the rubric table both read this, so they cannot disagree.
 */
const SCORE_PARTS = [
  {
    name: "Local citations",
    w: 30,
    c: "#03155a",
    checks: "2",
    ex: "Listed on the directories checked: pass at 80%+, warn at 30%+, fail below",
  },
  {
    name: "Profile information",
    w: 14,
    c: "#0a2a99",
    checks: "9 (+1 if Google shows the business as closed)",
    ex: "Description: pass at 250+ characters, warn when shorter, fail when missing",
  },
  {
    name: "Reviews & reputation",
    w: 14,
    c: "#0b3bd0",
    checks: "9",
    ex: "Average rating: pass at 4.5★+, warn at 4.0–4.4★, fail below 4.0★",
  },
  {
    name: "Local ranking visibility",
    w: 11,
    c: "#0454ff",
    checks: "4",
    ex: "Top 3 across the grid: pass at ⅔ of the points, warn at ⅓, fail below",
  },
  {
    name: "Keyword optimization",
    w: 11,
    c: "#2f6bff",
    checks: "7",
    ex: "Main keyword in the description: pass when named, warn when partly, fail when absent",
  },
  {
    name: "Website SEO health",
    w: 9,
    c: "#3f7fff",
    checks: "12",
    ex: "Mobile speed: pass at PageSpeed 70+ with LCP ≤ 2.5s, warn at 50+ or LCP ≤ 4s, fail slower",
  },
  {
    name: "Engagement & activity",
    w: 6,
    c: "#4a8fff",
    checks: "4",
    ex: "Latest Google Post: pass within 30 days, warn within 90, fail older or none",
  },
  {
    name: "Photos & visual content",
    w: 5,
    c: "#6fa5ff",
    checks: "4 (+6 for you to check yourself, not scored)",
    ex: "Photo count: pass at 50+, warn at 10–49, fail under 10",
  },
];

const VERDICTS = [
  { name: "Room to grow", range: "below 60", c: "#cfd6e4" },
  { name: "Fair", range: "60+", c: "#8fb6ff" },
  { name: "Good", range: "70+", c: "#4a8fff" },
  { name: "Strong", range: "80+", c: "#0454ff" },
  { name: "Excellent", range: "90+", c: "#03155a" },
];

const COMPETITORS = [
  { rank: 1, name: "Competitor A", rating: "4.8", reviews: 412 },
  { rank: 2, name: "Your business", rating: "4.6", reviews: 128, me: true },
  { rank: 3, name: "Competitor B", rating: "4.4", reviews: 260 },
  { rank: 4, name: "Competitor C", rating: "4.9", reviews: 87 },
];

const COMPETITOR_POINTS = [
  "The listings ranking at your own location, ads removed",
  "Your rating against their average",
  "Your review count against their median, and your review pace against the top 3",
  "Your photo count against theirs",
  "The categories they use that you don't",
  "The local citation directories they're already listed on",
  "Google's own “People also search for” list",
];

const PHASES = [
  {
    days: "Days 1–7",
    title: "Fix the essentials",
    tasks: [
      "Add additional categories",
      "Take the description past 250 characters",
      "Reply to the two unanswered low-star reviews",
    ],
  },
  {
    days: "Days 8–14",
    title: "Build trust and content",
    tasks: ["Upload a cover photo", "Add 16 more photos to reach 50", "Fill in the missing attributes"],
  },
  {
    days: "Days 15–30",
    title: "Grow local visibility",
    tasks: [
      "Add a booking link to the profile",
      "Keep new reviews coming in",
      "Run the audit again and compare the grid",
    ],
  },
];

const CHIPS = [
  "dentist",
  "plumber",
  "coffee shop",
  "car repair",
  "hair salon",
  "estate agent",
  "physiotherapist",
  "[service] near me",
  "emergency [service]",
  "best [business] in [city]",
];

const STEPS = [
  {
    n: "01",
    title: "Paste the Google Maps link",
    text: "A share link, a full Maps URL or a Place ID — whatever you copied from Google works. No business name to type, no Google account to connect, so it works as a GMB audit tool for any listing, yours or a competitor's.",
  },
  {
    n: "02",
    title: "Add a keyword, or don't",
    text: "Type the search you want to be found for. Leave it blank and the audit uses the listing's own primary category.",
  },
  {
    n: "03",
    title: "The listing gets audited",
    text: "The profile, its 50 newest reviews, recent posts and the website are read, the 3×3 rank grid runs around the business, and the competitors at your location are lined up beside you.",
  },
  {
    n: "04",
    title: "Work the plan, then run again",
    text: "Fix what the 30-day plan puts first, then run the audit again to see the score move. Every past audit of the profile stays in its history.",
  },
];

/**
 * The checklist table. "What we check" lists real check ids' labels from
 * report.ts; "why" and "fix" paraphrase that check's own detail / fix strings.
 */
const CHECKLIST = [
  {
    area: "Categories",
    what: "Primary category set, additional categories, whether they match your keyword, and the categories top competitors use that you don't",
    why: "The primary category is the strongest relevance signal a profile has",
    fix: "Pick the most specific primary category; add secondary categories for services you actually provide (up to 9)",
  },
  {
    area: "Description",
    what: "Length (250+ characters passes; Google allows 750), your main keyword, related services and your town",
    why: "Short descriptions leave out services and the areas you serve",
    fix: "Expand towards 750 characters: say the main service in the first sentence, with the town and the neighbourhoods you serve",
  },
  {
    area: "Hours, phone & address",
    what: "Opening hours, phone number, a visible address, business name and whether Google shows the business as closed",
    why: "Profiles without hours can be filtered out of “open now” searches, and no phone means no call button",
    fix: "Add regular and holiday hours and a local phone answered during opening hours",
  },
  {
    area: "Attributes",
    what: "How many attributes are set (5 or more passes)",
    why: "Attributes show on the profile and in search filters",
    fix: "Fill in every attribute that applies: accessibility, amenities, payments, highlights",
  },
  {
    area: "Reviews",
    what: "Rating, review count against the median of competitors ranking nearby, reviews in the last 30 / 90 days, pace against the top 3, share of 1–2★ reviews, reply rate, reply time, unanswered low ratings and reviews that name your service",
    why: "Volume and rating are prominence signals, and searchers read the low ratings first",
    fix: "Ask every customer for a review with a short link, without incentives, and reply to every review within 48 hours",
  },
  {
    area: "Photos",
    what: "Photo count (50+ passes, under 10 fails), logo, cover photo and your count against the competitors' median",
    why: "Searchers compare profiles side by side, photos included",
    fix: "Add recent photos of the exterior, interior, team and work, a few every month",
  },
  {
    area: "Google Posts",
    what: "Date of the latest post (within 30 days passes), posts in the last 90 days and offer or event posts",
    why: "Recent posts show the business is active next to competitors",
    fix: "Publish a post each week, an offer, a recent job, news or an event, with a photo and a button",
  },
  {
    area: "Website, UTM & booking link",
    what: "Website link, HTTPS, homepage open to Google, mobile speed, mobile layout, title, meta description, broken links, LocalBusiness schema, service and location pages, UTM tags on the link and a booking or quote link",
    why: "Searchers go from the profile to your site, most of them on a phone",
    fix: "Link a fast, indexable page with UTM tags, add LocalBusiness schema that matches the profile, and add a booking link",
  },
  {
    area: "Local citations",
    what: "Whether you're listed on the local citation directories checked, and on the ones your top competitors use",
    why: "Each listing is a citation (name, address, phone) and a link Google can follow to your site",
    fix: "Add the business to each missing directory with exactly the same name, address and phone as the profile",
  },
];

/** Reasons a listing doesn't show, each tied to the report.ts checks that catch it. */
const CAUSES = [
  {
    title: "The profile isn't claimed, or shows as closed",
    text: "An unclaimed profile can be edited by anyone. A profile Google marks as temporarily or permanently closed tells searchers not to come.",
    checks: "Claimed by the owner · Business status",
  },
  {
    title: "The primary category is wrong",
    text: "Categories carry the most relevance weight. If yours doesn't match what people search for, Google has little to match against.",
    checks: "Primary category · Category matches the keyword",
  },
  {
    title: "No additional categories",
    text: "Without secondary categories the profile can only show for one service, while competitors cover the rest.",
    checks: "Additional categories · Competitor keyword gaps · Category vs. top competitors",
  },
  {
    title: "No opening hours",
    text: "Profiles without hours can be filtered out of “open now” searches.",
    checks: "Opening hours",
  },
  {
    title: "Fewer reviews than the businesses around you",
    text: "Review volume, rating and a steady flow of new reviews feed prominence. The audit measures yours against the listings ranking at your location.",
    checks: "Review volume · Review growth vs. competitors · Average rating",
  },
  {
    title: "The searcher is too far away",
    text: "Distance is one of Google's three local factors. You may rank at your door and vanish a short drive away — the rank grid shows exactly where.",
    checks: "Rank at the business · Top 3 across the area",
  },
  {
    title: "Missing from the directories competitors use",
    text: "Listings on local directories back up your name, address and phone, and link to your site.",
    checks: "Listed on local citation directories · Listed where competitors are",
  },
];

const STATS = [
  { value: "50+", label: "checks on every profile" },
  { value: "9", label: "rank grid points" },
  { value: "95", label: "credits an audit" },
  { value: "$9", label: "a month for 500 credits" },
];

const BENEFITS = [
  {
    icon: Printer,
    title: "Print it or save as PDF",
    text: "The whole report prints cleanly from the browser, ready to hand to a client or drop into a pitch.",
  },
  {
    icon: RefreshCw,
    title: "Run again in one click",
    text: "Re-audit after you have made the changes and see the score difference next to the last result.",
  },
  {
    icon: Search,
    title: "Check another keyword",
    text: "Run the rank grid again for a different search straight from the report, without starting over.",
  },
  {
    icon: MapPin,
    title: "Carries on in Maps Tracker",
    text: "The grid is a real Maps Tracker scan saved to your account, so the ranking you audited today is the first point of its history.",
  },
  {
    icon: History,
    title: "Every audit kept",
    text: "Each business keeps its earlier audits, so you can show what changed and when.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing guessed",
    text: "When Google does not return a field, the check is marked Not verified and left out of the score — never counted as a fail.",
  },
];

const FREE_POINTS = [
  "Google rank tracking",
  "Manual checks and rank history",
  "100 credits a month for your first 3 months",
  "No credit card required",
];

const PAID_POINTS = [
  "Audit every client's listing",
  "Every check, the rank grid and plan",
  "Audit history for each business",
  "Cancel anytime",
];

const FAQS = [
  {
    q: "What is the Google local pack, and why does it matter?",
    a: "The local pack is the block of a map and the top few business listings Google shows for searches with local intent, like “dentist near me” or “plumber in Leeds”. It sits above the regular results and shows the rating, hours, phone and directions right there, so searchers often call, visit or book without scrolling further. For a local business, being in it is usually worth more than a page-one organic ranking.",
  },
  {
    q: "How does Google decide who appears in the local pack?",
    a: "Google describes three factors: relevance (how well the profile matches the search), distance (how close the business is to the searcher or the place named) and prominence (how well known and well reviewed it is, on Google and across the web). You can't move your building, so the audit focuses on what you control: categories, description and keywords for relevance; reviews, photos, posts, citations and the website for prominence; and a 3×3 rank grid to show how far your visibility reaches from your door.",
  },
  {
    q: "What is a GMB audit?",
    a: "A GMB (Google My Business) audit, also called a GBP or Google Business Profile audit, checks everything on and around a business listing that affects whether it shows up on Google Maps and in the local pack: categories, description, hours, reviews, photos, posts, the linked website and local citations. FreeSERP's audit runs 50+ of those checks from a Google Maps link, adds a 3×3 local rank grid and a comparison with the competitors ranking around you, and turns what failed into a 30-day plan.",
  },
  {
    q: "Is GMB now called Google Business Profile?",
    a: "Yes. Google renamed Google My Business to Google Business Profile, so a GMB audit, a GBP audit and a Google My Business audit are the same thing.",
  },
  {
    q: "What does the Google Business Profile audit check?",
    a: "More than 50 checks across eight areas: the profile (claimed status, categories, description, phone, hours, address, attributes, business name), keywords (main and secondary keywords, service and location terms, category fit, competitor gaps, buying-intent searches), reviews (rating, volume, recency, growth against competitors, reply rate and speed, unanswered low ratings, reviews that mention your service), photos (count, logo, cover, against competitors), activity (Google Posts, offers, booking and contact options), the website (HTTPS, speed, mobile, title and meta description, broken links, LocalBusiness schema, service and location pages, a trackable link), local citations, and local visibility from the rank grid.",
  },
  {
    q: "How complete does my Google Business Profile need to be?",
    a: "As complete as you can honestly make it. Claim the profile, pick the primary category that best matches what you do, add the additional categories that also apply, write a description of at least 250 characters that says what you do and where, and fill in phone, address, hours and attributes. A complete profile gives Google more to match against searches and gives searchers fewer reasons to pick someone else. The audit flags every gap and puts the fix in the 30-day plan.",
  },
  {
    q: "Do reviews and replies affect local rankings?",
    a: "Reviews feed prominence, and they are the first thing searchers compare in the pack. Volume, rating and a steady stream of recent reviews all matter, and replying shows you are active and listening. The audit reads your 50 newest reviews, compares your rating, review count and review pace with the businesses ranking around you, and flags slow replies and low ratings left unanswered.",
  },
  {
    q: "What are local citations and NAP consistency?",
    a: "A citation is any listing of your business name, address and phone number (NAP) on another site, such as a local directory. Matching details everywhere help Google trust that the business is real and where it says it is. The audit checks whether you are listed on a set of local citation directories, shows which ones your top competitors already use, and links to where to add the business. Use exactly the same name, address and phone as your profile on each.",
  },
  {
    q: "Do local backlinks help with Google Maps rankings?",
    a: "Links from other local websites — suppliers, partners, local news, community groups, sponsorships — add to prominence and send people who are already nearby. The audit does not count backlinks; it checks the local citation directories and the website your profile links to, including LocalBusiness schema and dedicated service and location pages, which give those links something useful to point at.",
  },
  {
    q: "How should I monitor my local performance?",
    a: "Rankings in the map change street by street, so a single check from one address can mislead. The audit's 3×3 rank grid searches from nine points around the business and is saved as a Maps Tracker scan, so you can keep tracking the same keyword across the area and re-run the audit to see the score move after each round of fixes.",
  },
  {
    q: "What link do I need?",
    a: "Any Google Maps link to the business — a share link from maps.app.goo.gl, a full /maps/place/ URL, a link with a CID or Place ID, or the Place ID itself. Paste what you copied; you do not need to own or have access to the listing.",
  },
  {
    q: "Do I need to own the profile to audit it?",
    a: "No. The audit reads what Google shows publicly about the listing, so you paste its Maps link and never sign in with Google or connect the profile.",
  },
  {
    q: "Can I audit a competitor's GMB profile?",
    a: "Yes. Paste the competitor's Google Maps link and it gets the same checks, rank grid and plan as your own listing. Every audit also lines the business up against the listings ranking at its location.",
  },
  {
    q: "Does the audit change anything on my profile?",
    a: "No. It only reads public data and has no access to your Google account, so nothing on the profile changes. You make the fixes yourself in your Business Profile, then re-run the audit to see the score move.",
  },
  {
    q: "Public-data audit vs Google sign-in audit: what's the difference?",
    a: "An audit that signs in with Google connects to the owner's account, so it only works for profiles you manage, though it can read owner-only figures such as Insights. FreeSERP's audit reads the public listing instead: it works for any business, competitors included, with nothing to connect, but owner-only figures like calls and direction requests aren't part of it.",
  },
  {
    q: "How often should I audit my Google Business Profile?",
    a: "After each round of fixes from the 30-day plan (its last step is to re-run the audit and measure progress), and whenever your hours, phone, address or categories change. The listing and reviews are reused for 10 days, so a re-run inside that window often costs less.",
  },
  {
    q: "Which keyword does the rank grid use?",
    a: "The one you type. Leave it blank and it uses the listing's primary category. The grid searches from nine points around the business, 1 km apart, and reads the top 20 Maps results at each one.",
  },
  {
    q: "How is the score calculated?",
    a: "Each check passes, warns or fails, and carries a weight. Categories are combined at Local citations 30%, Profile 14%, Reviews 14%, Local visibility 11%, Keywords 11%, Website 9%, Activity 6% and Photos 5% into a score out of 100. It is FreeSERP's score, not one Google publishes — and a check Google returned no data for is left out rather than counted as a fail.",
  },
  {
    q: "What does an audit cost?",
    a: "95 credits: 60 for the listing and reviews and 35 for the rank grid. The listing and reviews part is free when they were fetched in the last 10 days, and the grid is free when you already have a recent scan for the same keyword. A failed audit is refunded. Maps audits run on any paid plan, from $9/month.",
  },
  {
    q: "Is there a free tool to audit my Google Business Profile?",
    a: "Not on FreeSERP: the audit needs a paid plan, from $9/month for 500 credits, which covers about 5 audits. The free plan covers Google rank tracking. You can open the sample report without an account to see everything an audit contains before you pay.",
  },
  {
    q: "Can I give the report to a client?",
    a: "Yes — print it or save it as a PDF straight from the browser. Reports are private to your account.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "For Maps audits, yes: they run on paid plans, from $9/month. The free plan needs no card and covers Google rank tracking with 100 credits a month for your first 3 months. Plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.",
  },
];

/** Credits per full audit: gbp.audit (60) + the 3×3 grid's maps.scan.point (35), both after the 5× multiplier. */
const CREDITS_PER_AUDIT = 95;

const WRAP = "mx-auto w-full max-w-[1139px] px-5 sm:px-8";

/* ══════════════════════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════════════════════ */

const SITE = "https://freeserp.com";
const PAGE_URL = `${SITE}/google-maps-audit`;

/** JSON-LD, same shape as components/rank-tracker/copy.ts. No aggregateRating: there are no real reviews to cite. */
const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Audit Suite", item: `${SITE}/audit-suite` },
      { "@type": "ListItem", position: 3, name: "Google Business Profile Audit", item: PAGE_URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FreeSERP Google Business Profile Audit",
    description: DESCRIPTION,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: PAGE_URL,
    offers: CREDIT_PLANS.map((p) => ({
      "@type": "Offer",
      name: p.label,
      price: String(p.price),
      priceCurrency: "USD",
      description: `${p.credits.toLocaleString("en-US")} credits a month, about ${Math.floor(p.credits / CREDITS_PER_AUDIT).toLocaleString("en-US")} audits`,
    })),
    featureList: HERO_POINTS,
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to audit a Google Business Profile",
    step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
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

/** Inline link inside body copy. */
function InLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[var(--accent)] underline underline-offset-2">
      {children}
    </Link>
  );
}

export default function GoogleMapsAuditPage() {
  return (
    <div className={`cmpa-scope ${inter.className} w-full overflow-x-hidden`}>
      {SCHEMAS.map((s) => (
        <script
          key={s["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <Nav />

      <main>
        {/* ── hero: copy on the left, a live-looking rank grid on the right ── */}
        <section id="top" className="cmpa-band cmpa-on-dark pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]`}>
            <div className="text-center lg:text-left">
              <a href="#grid" className="cmpa-eyebrow">
                <b>New</b>
                A 3×3 local rank grid in every audit
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>

              <h1 className="cmpa-h1 mx-auto mt-7 max-w-[20ch] text-white lg:mx-0">
                Google Business Profile audit:{" "}
                <span className="cmpa-grad-text">find out why you&rsquo;re not showing up on Google Maps</span>
              </h1>

              <p className="cmpa-lead mx-auto mt-6 max-w-[54ch] lg:mx-0">
                Paste your Google Maps link. FreeSERP audits the Business Profile in 50+ checks, maps
                where you rank around your own front door, lines you up against the listings beating
                you and hands back a 30-day plan to fix it.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Cta placement="hero" label="Audit my listing" />
                <a
                  href={SAMPLE_REPORTS.maps.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmpa-btn cmpa-btn-lg cmpa-btn-ghost"
                >
                  View sample report
                </a>
              </div>
            </div>

            <HeroMap />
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

        {/* The demo component shows a simplified five-area version with its own
            weights; the caption points at the real rubric so the page doesn't
            contradict report.ts. */}
        <DemoSection
          title="Fix a check, watch the score climb"
          sub="A simplified, interactive example with five of the audit's eight areas. Click, toggle and drag. The real areas and weights are in the score rubric below."
        >
          <GbpAuditDemo />
        </DemoSection>

        {/* ── definition ── */}
        <section id="what" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead label="Basics" name="Definition" title="What is a Google Business Profile (GMB) audit?" />
            <div className="cmpa-lead mx-auto mt-6 max-w-[68ch] space-y-4 text-center">
              <p>
                A Google Business Profile audit checks everything on and around a listing that decides
                whether it shows up on Google Maps and in the local pack. Google renamed Google My
                Business to Google Business Profile, so a GMB audit, a GBP audit and a Google My
                Business audit are the same thing.
              </p>
              <p>
                FreeSERP&rsquo;s Maps audit reads the public listing from a Google Maps link, with no
                Google sign-in, so it works on any business, yours or a competitor&rsquo;s. It runs 50+
                checks across the profile, reviews, keywords, photos, posts, website and local
                citations, maps where you rank on a 3×3 grid and turns what failed into a 30-day plan.
              </p>
            </div>
          </div>
        </section>

        {/* ── bento: the eight scored areas grouped into five tiles ── */}
        <section id="checks" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Audit"
              name="The checks"
              title="What the GMB audit checks: 50+ checks in eight areas"
              sub="Google ranks the local pack on relevance, distance and prominence. The audit checks everything you control behind them — profile, keywords, reviews, photos, posts, website and local citations. The tiles group related areas; the full checklist and rubric follow."
            />
            <p className="mt-5 text-center">
              <span className="gma-example">Example report · illustrative figures</span>
            </p>

            <div className="gma-bento mt-12">
              {/* Profile */}
              <article className="cmpa-card gma-tile gma-span-3">
                <TileHead icon={Store} name="Profile & keywords" sub="16 checks" weight="25%" />
                <div className="mt-5 grid gap-2">
                  {PROFILE_ROWS.map((r) => (
                    <div key={r.label} className="gma-check">
                      <span>
                        {r.label}
                        {r.note && <small> · {r.note}</small>}
                      </span>
                      <StatusChip s={r.s} />
                    </div>
                  ))}
                </div>
              </article>

              {/* Reviews */}
              <article className="cmpa-card gma-tile gma-span-3">
                <TileHead icon={Star} name="Reviews" sub="9 checks · 50 newest read" weight="14%" />
                <div className="mt-5 grid gap-6 sm:grid-cols-[auto_1fr]">
                  <div>
                    <div className="text-[52px] leading-none font-semibold tracking-[-2px]">4.6</div>
                    <div className="mt-2 flex gap-0.5 text-[#f5a623]" aria-hidden>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <div className="mt-1.5 text-[13px] text-[var(--muted)]">128 reviews</div>
                  </div>
                  <div className="grid gap-2">
                    {STARS.map((s) => (
                      <div key={s.n} className="grid grid-cols-[22px_1fr] items-center gap-2 text-[12.5px] text-[var(--muted)]">
                        <span>{s.n}★</span>
                        <div className="gma-bar">
                          <i style={{ "--w": s.w } as React.CSSProperties} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-auto grid gap-2 pt-6">
                  <div className="gma-check">
                    <span>
                      Owner reply rate <small>· 14 of 20 replied</small>
                    </span>
                    <StatusChip s="warn" />
                  </div>
                  <div className="gma-check">
                    <span className="flex items-center gap-2">
                      <MessageSquareWarning className="h-4 w-4 text-[var(--accent)]" strokeWidth={2} />
                      2 reviews of 3★ or lower have no reply
                    </span>
                    <StatusChip s="fail" />
                  </div>
                </div>
              </article>

              {/* Visibility — the grid as a small map, with its three numbers */}
              <article id="grid" className="cmpa-card gma-tile gma-span-2 scroll-mt-24">
                <TileHead icon={LayoutGrid} name="Local visibility" sub="4 checks" weight="11%" />
                <div className="gma-minimap mt-5">
                  {GRID.map((r, i) =>
                    i === 4 ? (
                      <span key={i} className="gma-minihome">
                        <Store className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                    ) : (
                      <span
                        key={i}
                        className={`gma-pin ${tier(r)}`}
                        style={{ left: `${GRID_X[i % 3]}%`, top: `${GRID_Y[Math.floor(i / 3)]}%` }}
                      >
                        {r ?? "–"}
                      </span>
                    ),
                  )}
                </div>
                <div className="gma-stats mt-auto pt-5">
                  <div>
                    <b>
                      {TOP3}/9
                    </b>
                    in top 3
                  </div>
                  <div>
                    <b>
                      {found.length}/9
                    </b>
                    found
                  </div>
                  <div>
                    <b>{AVG}</b>
                    avg. rank
                  </div>
                </div>
              </article>

              {/* Photos — count against the 10 / 50 thresholds, then logo and cover */}
              <article className="cmpa-card gma-tile gma-span-2">
                <TileHead icon={Camera} name="Photos & activity" sub="8 checks · photos & posts" weight="11%" />
                <div className="gma-photos mt-5">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <span key={i} />
                  ))}
                  <span className="empty">+16</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between text-[13px]">
                  <span>
                    <b className="text-[15px]">34</b> photos
                  </span>
                  <span className="text-[var(--muted)]">16 to pass</span>
                </div>
                <div className="gma-track mt-2">
                  <div className="gma-bar">
                    <i style={{ "--w": 68 } as React.CSSProperties} />
                  </div>
                  <span style={{ left: "20%" }}>10</span>
                  <span style={{ left: "100%" }}>50</span>
                </div>
                <div className="mt-auto grid gap-2 pt-6">
                  <div className="gma-check">
                    <span>Logo</span>
                    <StatusChip s="pass" />
                  </div>
                  <div className="gma-check">
                    <span>Cover photo</span>
                    <StatusChip s="fail" />
                  </div>
                </div>
              </article>

              {/* Website — the link as a browser bar, the booking action, then checks */}
              <article className="cmpa-card gma-tile gma-span-2">
                <TileHead icon={Globe} name="Website & actions" sub="12 checks" weight="9%" />
                <div className="gma-browser mt-5">
                  <div className="gma-browser-bar">
                    <Lock className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={2.4} />
                    yourbusiness.com
                  </div>
                  <div className="flex flex-wrap gap-1.5 p-3">
                    <span className="gma-param">utm_source=gbp</span>
                    <span className="gma-param">utm_medium=organic</span>
                  </div>
                </div>
                <div className="gma-book mt-3">
                  <CalendarPlus className="h-4 w-4" strokeWidth={2} />
                  Book online
                  <small>not set</small>
                </div>
                <div className="mt-auto grid gap-2 pt-6">
                  <div className="gma-check">
                    <span>HTTPS</span>
                    <StatusChip s="pass" />
                  </div>
                  <div className="gma-check">
                    <span>UTM tags on the link</span>
                    <StatusChip s="pass" />
                  </div>
                  <div className="gma-check">
                    <span>Booking link</span>
                    <StatusChip s="fail" />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── why you're not showing: each cause tied to the checks that catch it ── */}
        <section id="not-showing" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Causes"
              name="Not on the map?"
              title="Why your business isn't showing up on Google Maps"
              sub="The common reasons a listing misses the map or the local pack, and the audit checks that catch each one."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CAUSES.map((c) => (
                <div key={c.title} className="cmpa-card flex flex-col p-7">
                  <h3 className="text-[17px] font-semibold tracking-[-0.5px]">{c.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{c.text}</p>
                  <p className="mt-auto pt-4 text-[12.5px] leading-[1.5] text-[var(--muted)]">
                    <b className="font-semibold text-[var(--ink)]">Caught by:</b> {c.checks}
                  </p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-[66ch] text-center text-[14.5px] leading-[1.6] text-[var(--body)]">
              For the signals behind these, read our guide to{" "}
              <InLink href="/blog/google-maps-ranking-factors-freeserp">Google Maps ranking factors</InLink>.
            </p>
          </div>
        </section>

        {/* ── the checklist ── */}
        <section id="checklist" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Checklist"
              name="Area by area"
              title="Google Business Profile audit checklist"
              sub="What the audit looks at in each area, why it matters and the fix it usually leads to."
            />
            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Area</th>
                    <th scope="col">What we check</th>
                    <th scope="col">Why it matters</th>
                    <th scope="col">Typical fix</th>
                  </tr>
                </thead>
                <tbody>
                  {CHECKLIST.map((r) => (
                    <tr key={r.area}>
                      <th scope="row">{r.area}</th>
                      <td>{r.what}</td>
                      <td>{r.why}</td>
                      <td>{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-6 max-w-[66ch] text-center text-[14px] leading-[1.6] text-[var(--muted)]">
              The website checks cover the homepage and the pages for your services and town. For a
              full site audit, use the <InLink href="/audit-suite">Audit Suite</InLink>.
            </p>
          </div>
        </section>

        {/* ── how the score adds up ── */}
        <section id="score" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Score"
              name="How it adds up"
              title="One number, and exactly where it came from"
              sub="Each check passes, warns or fails. Each of the eight areas is weighted. The total lands on a plain verdict, and it is FreeSERP's score — not one Google publishes."
            />

            <div className="cmpa-soft mt-12 p-6 sm:p-10">
              <div className="gma-stack">
                {SCORE_PARTS.map((p) => (
                  <div key={p.name} style={{ flex: p.w, background: p.c }}>
                    {p.w}%
                    <small className="hidden sm:block">{p.name}</small>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="text-[13px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
                    Every check counts as
                  </p>
                  <div className="gma-weights mt-4">
                    <div>
                      <StatusChip s="pass" />
                      <span>
                        <b>1 point</b> — done right
                      </span>
                    </div>
                    <div>
                      <StatusChip s="warn" />
                      <span>
                        <b>½ point</b> — there, but not enough
                      </span>
                    </div>
                    <div>
                      <StatusChip s="fail" />
                      <span>
                        <b>0 points</b> — missing or wrong
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.55] text-[var(--muted)]">
                    No data from Google? The check is marked Not verified and left out entirely.
                  </p>
                </div>

                <div>
                  <p className="text-[13px] font-semibold tracking-[0.04em] text-[var(--muted)] uppercase">
                    The verdict on your score
                  </p>
                  <div className="gma-scale mt-4">
                    {VERDICTS.map((v) => (
                      <div key={v.name} style={{ borderTopColor: v.c }}>
                        <b>{v.name}</b>
                        {v.range}
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.55] text-[var(--muted)]">
                    Re-audit the same business and the report shows how far the score moved since last
                    time.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="mt-14 text-center text-[22px] font-semibold tracking-[-0.6px]">The score rubric</h3>
            <div className="cmpa-table-scroll mt-6">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Area</th>
                    <th scope="col">Scored checks</th>
                    <th scope="col">Weight</th>
                    <th scope="col">Example: pass / warn / fail</th>
                  </tr>
                </thead>
                <tbody>
                  {SCORE_PARTS.map((p) => (
                    <tr key={p.name}>
                      <th scope="row">{p.name}</th>
                      <td>{p.checks}</td>
                      <td className="cmpa-yes">{p.w}%</td>
                      <td>{p.ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cmpa-soft mt-10 p-6 sm:p-10">
              <h3 className="text-[19px] font-semibold tracking-[-0.6px]">What the audit can&rsquo;t tell you</h3>
              <ul className="mt-5 space-y-3">
                <Point>
                  The score is FreeSERP&rsquo;s, not one Google publishes, so read it as a to-do list,
                  not a ranking prediction.
                </Point>
                <Point>
                  {/* One span: Point is a flex row, so bare text and links would split into columns. */}
                  <span>
                    How close the searcher is matters a lot, and the grid only covers a neighbourhood:
                    3×3 points, 1 km from the business to each edge. For a wider area, track bigger
                    grids (up to 21×21) in{" "}
                    <InLink href="/google-maps-rank-tracker">Google Maps Tracker</InLink>, and see our{" "}
                    <InLink href="/blog/hyperlocal-seo-strategy-guide-2026-freeserp">hyperlocal SEO guide</InLink>.
                  </span>
                </Point>
                <Point>
                  It reads the public listing, so owner-only Insights figures, such as calls and
                  direction requests, aren&rsquo;t in it. It sees whether a profile is claimed, not
                  whether Google has verified or suspended it.
                </Point>
                <Point>
                  Google shares a photo count but no photo dates or types, so new, team, premises and
                  product photos, regular uploads and video are listed for you to check yourself and
                  never scored.
                </Point>
                <Point>
                  When Google returns no data for a check, it&rsquo;s marked Not verified and left out
                  of the score.
                </Point>
              </ul>
            </div>
          </div>
        </section>

        {/* ── competitors ── */}
        <section className="pb-20 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2`}>
            <div>
              <span className="cmpa-tag">
                <b>Compare</b>
                The map around you
              </span>
              <h2 className="cmpa-h2 mt-5">You, beside the listings that beat you</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                The audit reads the Maps results at your own location and lines your profile up
                against them — so a review count is never judged in a vacuum.
              </p>
              <ul className="mt-7 space-y-3">
                {COMPETITOR_POINTS.map((p) => (
                  <Point key={p}>{p}</Point>
                ))}
              </ul>
            </div>

            <div className="cmpa-soft p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-semibold">
                  <Trophy className="h-4 w-4 text-[var(--accent)]" strokeWidth={2} />
                  Ranking at your location
                </span>
                <span className="gma-example">Example</span>
              </div>
              <div className="gma-comp">
                <div className="head">
                  <span>#</span>
                  <span>Business</span>
                  <span>Rating</span>
                  <span>Reviews</span>
                </div>
                {COMPETITORS.map((c) => (
                  <div key={c.rank} className={c.me ? "me" : undefined}>
                    <span className="rk">{c.rank}</span>
                    <span className={c.me ? "font-semibold" : undefined}>{c.name}</span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-[#f5a623]" fill="currentColor" strokeWidth={0} />
                      {c.rating}
                    </span>
                    <span>{c.reviews}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── the 30-day plan ── */}
        <section id="plan" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Output"
              name="The action plan"
              title="Thirty days, in the order that matters"
              sub="Every task comes from a check that failed or warned, so nothing on the list is filler — and the essentials always come first."
            />
            <p className="mt-5 text-center">
              <span className="gma-example">Example tasks</span>
            </p>

            <div className="gma-timeline mt-12">
              {PHASES.map((p) => (
                <article key={p.days} className="cmpa-card gma-phase">
                  <div className="flex items-center gap-3">
                    <span className="gma-phase-dot">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="gma-days">{p.days}</span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.6px]">{p.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {p.tasks.map((t) => (
                      <Point key={t}>{t}</Point>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── who it is for ── */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Keywords"
              name="Who it is for"
              title="Any business people find on the map"
              sub="If customers search for what you do and pick from the pins, the audit applies to you."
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
            <SectionHead label="Setup" name="How it works" title="How to audit a Google Business Profile in 4 steps" />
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
              title="An audit that keeps working after the first run"
              sub="Print it for the client, fix what it found, then run it again and show the difference."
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

        {/* Note overridden here: the shared one reads "Google Maps audits needs a paid plan". */}
        <SampleReport
          {...SAMPLE_REPORTS.maps}
          copy={{
            ...SAMPLE_REPORTS.maps.copy,
            note: "Example data — opens in a new tab. Google Business Profile audits need a paid plan.",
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
              sub="Maps audits are on every paid plan, on one balance with rank tracking, AI visibility, site audits and keyword research."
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
                  Auditing listings for clients?
                </p>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.55] text-[var(--body)]">
                  A full audit is 95 credits, and re-running one within 10 days often costs less.
                  Tell us how many locations you look after and we will size the balance for you.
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
              See your listing <span className="cmpa-grad-text">the way Google sees it</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-[16px] leading-[1.6] text-white/60">
              One Google Maps link, 50+ checks, a local rank grid and a 30-day plan. On any paid
              plan from $9/month.
            </p>
            <div className="mt-8 flex justify-center">
              <Cta placement="final_cta" label="Audit my listing" />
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

/** The hero visual: the example 3×3 grid as pins on a CSS-drawn map. */
function HeroMap() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="gma-mapcard">
        <div className="gma-map" role="img" aria-label={`Example rank grid: top 3 at ${TOP3} of 9 points around the business`}>
          {GRID.map((r, i) =>
            i === 4 ? null : (
              <span
                key={i}
                className={`gma-pin ${tier(r)}`}
                style={
                  {
                    left: `${GRID_X[i % 3]}%`,
                    top: `${GRID_Y[Math.floor(i / 3)]}%`,
                    "--d": i,
                  } as React.CSSProperties
                }
              >
                {r ?? "–"}
              </span>
            ),
          )}
          <span className="gma-home">
            <Store className="h-5 w-5" strokeWidth={2} />
            <b>{GRID[4]}</b>
          </span>
        </div>

        <div className="gma-listing">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-[15px] font-semibold">Your business</span>
              <span className="gma-example">Example</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[13px] text-[var(--muted)]">
              <Star className="h-3.5 w-3.5 text-[#f5a623]" fill="currentColor" strokeWidth={0} />
              4.6 · 128 reviews · Dentist
            </div>
            <div className="gma-legend mt-2.5">
              <span>
                <i style={{ background: "#0454ff" }} />
                Top 3
              </span>
              <span>
                <i style={{ background: "#4a8fff" }} />
                4–10
              </span>
              <span>
                <i style={{ background: "#cfd6e4" }} />
                11–20
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="gma-ring" style={{ "--v": 78 } as React.CSSProperties}>
              <span>78</span>
            </div>
            <div className="hidden text-[12px] leading-[1.3] text-[var(--muted)] sm:block">
              Score
              <br />
              <b className="text-[14px] text-[var(--ink)]">Good</b>
            </div>
          </div>
        </div>
      </div>

      {/* Placed off the pins: one hangs over the card's top edge, the other
          sits in the gap between the first and second row of the grid. */}
      <div className="gma-float hidden sm:flex -left-5 -top-6">
        <span className="gma-dot">
          <LayoutGrid className="h-4 w-4" strokeWidth={2} />
        </span>
        Top 3 at {TOP3} of 9 points
      </div>
      <div className="gma-float late hidden sm:flex -right-6 top-[24%]">
        <span className="gma-dot">
          <MessageSquareWarning className="h-4 w-4" strokeWidth={2} />
        </span>
        2 reviews need a reply
      </div>
    </div>
  );
}

function TileHead({ icon: Icon, name, sub, weight }: { icon: LucideIcon; name: string; sub: string; weight: string }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="cmpa-icon">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </span>
      <span>
        <span className="block text-[17px] font-semibold tracking-[-0.5px]">{name}</span>
        <span className="block text-[12.5px] text-[var(--muted)]">{sub}</span>
      </span>
      <span className="gma-weight">{weight}</span>
    </div>
  );
}

function StatusChip({ s }: { s: Status }) {
  return <span className={`gma-s ${s}`}>{s === "pass" ? "Pass" : s === "warn" ? "Warn" : "Fail"}</span>;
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
          100 credits for Google rank checks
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
