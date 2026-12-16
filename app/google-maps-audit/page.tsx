import type { Metadata } from "next";
import { SampleReport } from "@/components/landing/SampleReport";
import { SAMPLE_REPORTS } from "@/components/landing/sample-reports";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowRight,
  Building2,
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
import { CREDIT_PLANS, LITE_PLAN } from "@/app/pricing/PricingPlans";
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

// Variant A of the page-optimisation handoff (current paid audit). Switch to
// variant B, "Free Google Business Profile Audit Tool | 50+ Checks", only once
// a free first audit actually works in billing.
const TITLE = "Google Business Profile Audit Tool | 50+ Checks | FreeSERP";
const DESCRIPTION =
  "Run 50+ checks with a Google Business Profile audit. See a 3×3 Maps grid, competitors, citation gaps and a 30-day plan. No Google sign-in needed.";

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

/** The four report benefits under the hero, each linking to the section that shows it. */
const HERO_POINTS = [
  { text: "50+ profile and website checks", href: "#checklist" },
  { text: "9 local search points", href: "#grid" },
  { text: "Competitor and citation gaps", href: "#competitors" },
  { text: "A 30-day action plan", href: "#plan" },
];

/** Paid access starts with Lite, billed annually, so Starter's $9 is never quoted as the floor. */
const LITE_LINE = `Lite at $${LITE_PLAN.annual}/month billed annually ($${LITE_PLAN.annual * 12}/year, ${LITE_PLAN.credits} credits a month)`;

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
    ex: "Directory coverage: pass at 80%+, warn at 30% to under 80%, fail below 30%",
  },
  {
    name: "Profile information",
    w: 14,
    c: "#0a2a99",
    checks: "9 (+1 when Google shows the business as closed)",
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
    ex: "Top 3 across the grid: pass at 6+ of the 9 points, warn at 3–5, fail below 3",
  },
  {
    name: "Keyword optimization",
    w: 11,
    c: "#2f6bff",
    checks: "7",
    ex: "Main keyword in the description: a natural description of the service passes, a partial match warns, none fails",
  },
  {
    name: "Website SEO health",
    w: 9,
    c: "#3f7fff",
    checks: "12",
    ex: "Mobile speed: pass needs both PageSpeed 70+ and LCP ≤ 2.5s; otherwise warn at PageSpeed 50+ or LCP ≤ 4s; anything slower fails",
  },
  {
    name: "Engagement & activity",
    w: 6,
    c: "#4a8fff",
    checks: "4",
    ex: "Latest Google Post: pass within 30 days, warn at 31–90 days, fail older or none",
  },
  {
    name: "Photos & visual content",
    w: 5,
    c: "#6fa5ff",
    checks: "4 (+6 manual checks, not scored)",
    ex: "Photo count: pass at 50+, warn at 10–49, fail under 10. Manual photo checks are separate",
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
  "The listings ranking for your keyword at your location, with ads and your own listing removed",
  "Your rating against their average",
  "Your review count against their median, and your review pace against the top 3",
  "Your photo count against theirs",
  "The categories they use that you don't",
  "The local citation directories they're already listed on",
  "Google's own “People also search for” list",
];

/**
 * The example plan. Each task names the finding it comes from (the example
 * figures in the tiles above), so the plan reads as evidence, not a promise.
 */
const PHASES: { days: string; title: string; tasks: { task: string; from: string; href?: string }[] }[] = [
  {
    days: "Days 1–7",
    title: "Accurate information",
    tasks: [
      { task: "Confirm business status, hours (holiday hours too) and phone", from: "Profile basics come before any ranking work" },
      { task: "Add only the additional categories that match services you provide", from: "From: Additional categories · none set" },
      { task: "Describe your actual services and area in plain language", from: "From: Description · 182 characters (a FreeSERP benchmark, not a Google rule)" },
    ],
  },
  {
    days: "Days 8–14",
    title: "Reviews and photos",
    tasks: [
      { task: "Reply to the two unanswered reviews rated 3★ or lower", from: "From: Low ratings answered · 2 without a reply" },
      { task: "Invite every genuine customer to leave an honest review, without incentives or filtering", from: "From: Review count below the nearby median" },
      { task: "Add a cover photo and useful, current photos; fill in the attributes that apply", from: "From: Cover photo · missing; Attributes · 3 of 5" },
    ],
  },
  {
    days: "Days 15–30",
    title: "Measure again",
    tasks: [
      { task: "Add the business to relevant missing directories and fix the booking link", from: "From: Local citations and Booking link checks" },
      { task: "Run the same keyword and grid again and compare", from: "A re-run within 10 days reuses the stored listing and reviews" },
      { task: "Track this area", from: "Keep watching the same grid between audits", href: "/google-maps-rank-tracker" },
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
    title: "Paste the public Maps link",
    text: "Copy a business’s Google Maps link or Place ID. Confirm the name and location before starting. You can also check a competitor’s public profile.",
  },
  {
    n: "02",
    title: "Choose a customer search",
    text: "Enter a service such as ‘emergency dentist’. Leave the field blank to use the primary category. A full audit uses 95 credits.",
  },
  {
    n: "03",
    title: "Read the findings",
    text: "Review the 50+ checks, the 3×3 rank grid and nearby competitors. Open a finding to see what was measured and how to address it.",
  },
  {
    n: "04",
    title: "Work through the 30-day plan",
    text: "Correct urgent details first, then work on customer questions and local visibility. Save a PDF and run the same search again to compare. A repeat run can cost less when recent data is reused.",
  },
];

/** The checklist table: what the report shows per area, and the action it points to. */
const CHECKLIST = [
  {
    area: "Profile basics",
    what: "Business status, public name, hours, phone, location or service area and applicable attributes",
    fix: "Correct outdated information. For a service-area business, check its setup before suggesting a public address.",
  },
  {
    area: "Categories and terms",
    what: "Primary category, relevant additional categories, description and missing service terms",
    fix: "Choose the most accurate categories. Explain actual services in plain language. Do not copy unrelated competitor categories.",
  },
  {
    area: "Reviews",
    what: "Rating, count, date range, owner replies, low ratings, review pace and nearby median",
    fix: "Answer unresolved concerns and invite all genuine customers to give honest feedback without incentives or filtering.",
  },
  {
    area: "Photos and posts",
    what: "Photo count, logo, cover and recent activity where available. Manual content checks are listed separately",
    fix: "Add useful, current images and timely updates. Photo and post thresholds are FreeSERP benchmarks, not Google requirements.",
  },
  {
    area: "Local visibility",
    what: "Keyword, grid spacing, scan time, result depth, center rank, found and top-three points",
    fix: "Compare like-for-like scans. Use Maps Tracker for continued monitoring or a larger area.",
  },
  {
    area: "Website and actions",
    what: "Public site URL, HTTPS, crawlability, mobile speed, metadata, service pages, tags and booking links",
    fix: "Fix broken destinations, add appropriate tracking and check the mobile booking or contact journey.",
  },
  {
    area: "Citations",
    what: "Directories checked, matches, missing entries and competitor coverage",
    fix: "Correct inaccurate business details and prioritize relevant directories. This is a presence check, not a full name, address and phone audit.",
  },
];

/** Why a listing doesn't show: what to look at in the report, then what to do. */
const CAUSES = [
  {
    title: "Missing listing or access issue",
    check: "Look for a resolvable listing, its status and public details. A public scan cannot confirm verification or suspension.",
    next: "Have the owner check the Business Profile dashboard for eligibility, verification, restrictions, duplicate profiles or pending changes.",
  },
  {
    title: "Wrong or incomplete details",
    check: "Check hours, open or closed status, phone and service area. Compare them with the real business.",
    next: "Correct factual errors, including holiday hours. A hidden address may be appropriate. Avoid inventing a location.",
  },
  {
    title: "Search intent mismatch",
    check: "Compare the search phrase with your actual services and relevant categories.",
    next: "Choose a precise primary category and only applicable additional ones. A missing secondary category does not automatically block visibility.",
  },
  {
    title: "Distance and competition",
    check: "Compare the center with the outer points. See which competitors appear at the same locations.",
    next: "Use the same search, scale and location on repeat scans. Do not read a single missing point as proof of a penalty.",
  },
  {
    title: "Review or citation gap",
    check: "Look at the peer review median, recent feedback, responses and missing directory entries.",
    next: "Fix inconsistent details and address customer concerns. A gap suggests where to investigate; it cannot establish the cause.",
  },
  {
    title: "Not enough evidence",
    check: "Data source unavailable, no valid comparison set or an old cached result.",
    next: "The check shows Not verified and is left out of the score — a source error never counts as a failure by the business. Run the audit again later.",
  },
];

/** GBP audit vs the two neighbouring jobs, so the page doesn't overclaim its scope. */
const SCOPES = [
  {
    name: "Google Business Profile audit",
    covers: "Your listing, nearby competition and the website signals tied to the profile",
    where: { text: "This audit", href: "#checklist" },
  },
  {
    name: "Maps ranking scan",
    covers: "Where you appeared for one search, at each point of a grid, at one time",
    where: { text: "Google Maps Tracker", href: "/google-maps-rank-tracker" },
  },
  {
    name: "Full local SEO audit",
    covers: "Also studies site architecture, local landing pages, links and conversions",
    where: { text: "Audit Suite", href: "/audit-suite" },
  },
];

/**
 * Published entry offers and documented scope, as reviewed on COMPARE_DATE.
 * Areas are never equated with checks. Recheck every row before each quarterly
 * review; after a free first audit ships, change only FreeSERP's access cell.
 */
const COMPARE_DATE = "December 15, 2026";
const TOOLS = [
  {
    name: "FreeSERP",
    href: "/google-maps-audit",
    access: "Public demo and sample report. Paid access for a live audit today. No owner Google account connection.",
    scope: "50+ checks, 3×3 rank grid, peer review and category benchmarks, citation gaps, 30-day plan, PDF and audit history.",
    when: "You want a local scan and prioritized plan for your listing or a competitor.",
  },
  {
    name: "Merchynt",
    href: "https://merchynt.com/gbp-audit-tool",
    access: "Free audit with the Google account that manages the profile. Check current eligibility.",
    scope: "Profile score, keyword heatmaps, top competitors, AI visibility and recommendations.",
    when: "You manage the profile and want a connected audit.",
  },
  {
    name: "SEOmator",
    href: "https://seomator.com/google-business-profile-audit",
    access: "Free public profile check without signup.",
    scope: "11 weighted checks, a score out of 100, a published rubric and a prioritized fix list.",
    when: "You want a quick preliminary profile review.",
  },
  {
    name: "Localo",
    href: "https://localo.com/local-seo-tool/gmb-audit-tool",
    access: "Free browser check without signup. The full audit is offered during a 14-day trial.",
    scope: "Preliminary areas with a local competitor comparison; the full audit runs a longer list of checks.",
    when: "You want a preliminary score for a particular local keyword.",
  },
  {
    name: "GMB Everywhere",
    href: "https://chromewebstore.google.com/detail/oibcaeeplepnjfjhokfcabnaafodppik",
    access: "Chrome extension, free to start. Check current usage limits.",
    scope: "Basic business data, review analysis, posts and website checks from Google Maps.",
    when: "You prefer an extension while viewing individual listings.",
  },
];

const STATS = [
  { value: "50+", label: "checks on every profile" },
  { value: "9", label: "rank grid points" },
  { value: "95", label: "credits an audit" },
  { value: "8", label: "weighted areas in the score" },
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
    q: "What is a GMB audit?",
    a: "A Google My Business audit reviews the public details of a local listing and recommends fixes. Google renamed Google My Business to Google Business Profile, so GMB and GBP audits refer to the same listing.",
  },
  {
    q: "How do I audit a Google Business Profile?",
    a: "Paste the Maps link, choose a keyword and confirm the business. Review the checks, compare nearby search results and work through the 30-day plan. Run the same search again after making changes.",
  },
  {
    q: "Is there a free Google Business Profile audit tool?",
    a: "Today you can explore our demo and full sample report for free. To run an audit on a real listing, you need paid access. A full audit uses 95 credits.",
  },
  {
    q: "How many credits does an audit use?",
    a: "A full audit uses 95 credits. The listing and reviews use 60 and the grid uses 35. A repeat run can cost less when recent data can be reused. Check the amount before starting. A failed audit is refunded.",
  },
  {
    q: "Can I audit a competitor’s GMB profile?",
    a: "Yes. Paste the public Maps link of an accessible listing. The audit checks public details without changing the listing or exposing the owner’s private performance data.",
  },
  {
    q: "How often should I audit my profile?",
    a: "Recheck after important changes to your listing and after a round of fixes. A monthly review is a useful starting point. Check when the data was collected before comparing results.",
  },
  {
    q: "Why is my business not showing up on Google Maps?",
    a: "Look up your exact business name first. If the listing is missing, check its status in your account. If it appears by name, compare categories, hours and distance for the search you want to rank for.",
  },
  {
    q: "What can’t a public GBP audit tell me?",
    a: "It can’t confirm your verification or suspension status, see private calls and direction requests, or identify every reason for a rank change. The score helps prioritize fixes.",
  },
  {
    q: "Do I need to sign in with Google?",
    a: "No. We use the public Maps link. You’ll need a FreeSERP account for your own audit and saved history. The interactive demo and sample report are available without a FreeSERP account.",
  },
  {
    q: "Is a GBP audit the same as a local SEO audit?",
    a: "A GBP audit focuses on your listing, local results and related website signals. A broader local SEO audit goes deeper into your site, content, local links and performance across locations.",
  },
  {
    q: "What is the Google local pack, and why does it matter?",
    a: "The local pack is the block of a map and the top few business listings Google shows for searches with local intent, like “dentist near me” or “plumber in Leeds”. It sits above the regular results and shows the rating, hours, phone and directions right there, so searchers often call, visit or book without scrolling further. For a local business, being in it is usually worth more than a page-one organic ranking.",
  },
  {
    q: "How does Google decide who appears in the local pack?",
    a: "Google describes three factors: relevance (how well the profile matches the search), distance (how close the business is to the searcher or the place named) and prominence (how well known and well reviewed it is, on Google and across the web). You can't move your building, so the audit focuses on what you control: categories, description and keywords for relevance; reviews, photos, posts, citations and the website for prominence; and a 3×3 rank grid to show how far your visibility reaches from your door. It reads public signals only, so it can't see every factor Google uses.",
  },
  {
    q: "What does the Google Business Profile audit check?",
    a: "More than 50 checks across eight areas: the profile (claimed status, categories, description, phone, hours, address, attributes, business name), keywords (main and secondary keywords, service and location terms, category fit, competitor gaps, buying-intent searches), reviews (rating, volume, recency, growth against competitors, reply rate and speed, unanswered low ratings, reviews that mention your service), photos (count, logo, cover, against competitors), activity (Google Posts, offers, booking and contact options), the website (HTTPS, speed, mobile, title and meta description, broken links, LocalBusiness schema, service and location pages, a trackable link), local citations, and local visibility from the rank grid.",
  },
  {
    q: "How complete does my Google Business Profile need to be?",
    a: "As complete as you can honestly make it. Claim the profile, pick the primary category that best matches what you do, add only the additional categories that also apply, describe what you do and where in plain language, and fill in phone, hours and the attributes that apply. Show an address only if customers visit you there. The audit flags gaps against FreeSERP’s benchmarks (for example 250+ characters for the description), which are not Google requirements, and puts the fixes in the 30-day plan.",
  },
  {
    q: "Do reviews and replies affect local rankings?",
    a: "Reviews feed prominence, and they are the first thing searchers compare in the pack. Volume, rating and a steady stream of recent reviews all matter, and replying shows you are active and listening. The audit reads your 50 newest reviews, compares your rating, review count and review pace with the businesses ranking around you, and flags slow replies and low ratings left unanswered. Invite every genuine customer to leave an honest review; never offer incentives or invite only the customers you expect to be pleased.",
  },
  {
    q: "What are local citations and NAP consistency?",
    a: "A citation is any listing of your business name, address and phone number (NAP) on another site, such as a local directory. Matching details everywhere help Google trust that the business is real and where it says it is. The audit checks whether you are listed on a set of local citation directories and shows which ones your top competitors already use. It is a presence check, not a full name, address and phone audit, so use exactly the same details as your profile on each.",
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
    q: "Does the audit change anything on my profile?",
    a: "No. It only reads public data and has no access to your Google account, so nothing on the profile changes. You make the fixes yourself in your Business Profile, then re-run the audit to see the score move.",
  },
  {
    q: "Which keyword does the rank grid use?",
    a: "The one you type. Leave it blank and it uses the listing's primary category. The grid searches from nine points around the business, 1 km apart, and reads the top 20 Maps results at each one.",
  },
  {
    q: "How is the score calculated?",
    a: "Each check passes (1), warns (½) or fails (0) and carries a weight; unavailable and manual checks are left out. Each area's verified checks are averaged, then the areas are combined at Local citations 30%, Profile 14%, Reviews 14%, Local visibility 11%, Keywords 11%, Website 9%, Activity 6% and Photos 5% into a score out of 100. If an area has no verified checks, its weight is dropped and the rest are rescaled; with no verified checks there is no score. It is FreeSERP's score, not one Google publishes.",
  },
  {
    q: "Can I give the report to a client?",
    a: "Yes — print it or save it as a PDF straight from the browser. Reports are private to your account.",
  },
  {
    q: "Do I need a credit card to start?",
    a: `For audits, yes: they need paid access, starting with ${LITE_LINE}. The free plan needs no card and covers Google rank tracking with 100 credits a month for your first 3 months. Plans can be cancelled at any time — email support@freeserp.com if you want a hand sizing one.`,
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

/**
 * JSON-LD as one graph, tied to the Organization and WebSite in app/layout.tsx.
 * No aggregateRating (no real reviews to cite), no $0 offer (the audit is paid).
 */
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE}/#website` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#app` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audit Suite", item: `${SITE}/audit-suite` },
        { "@type": "ListItem", position: 3, name: "Google Business Profile Audit", item: PAGE_URL },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#app`,
      name: "FreeSERP Google Business Profile Audit",
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      provider: { "@id": `${SITE}/#organization` },
      offers: [
        {
          "@type": "Offer",
          name: `${LITE_PLAN.label} (annual)`,
          price: String(LITE_PLAN.annual * 12),
          priceCurrency: "USD",
          description: `${LITE_PLAN.credits} credits a month, billed yearly, about ${Math.floor(LITE_PLAN.credits / CREDITS_PER_AUDIT)} audit a month`,
        },
        ...CREDIT_PLANS.map((p) => ({
          "@type": "Offer",
          name: p.label,
          price: String(p.price),
          priceCurrency: "USD",
          description: `${p.credits.toLocaleString("en-US")} credits a month, about ${Math.floor(p.credits / CREDITS_PER_AUDIT).toLocaleString("en-US")} audits`,
        })),
      ],
      featureList: HERO_POINTS.map((p) => p.text),
    },
    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#howto`,
      name: "How to audit a Google Business Profile",
      step: STEPS.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.text,
        url: `${PAGE_URL}#step-${i + 1}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/** Outbound link inside body copy. */
function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--accent)] underline underline-offset-2">
      {children}
    </a>
  );
}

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <Nav />

      <main>
        {/* ── hero: copy on the left, a live-looking rank grid on the right ── */}
        <section id="audit" className="cmpa-band cmpa-on-dark pt-28 pb-20 sm:pt-36 sm:pb-28">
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
                    Google Business Profile Audit
                  </li>
                </ol>
              </nav>

              <a href="#grid" className="cmpa-eyebrow">
                <b>New</b>
                A 3×3 local rank grid in every audit
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>

              <h1 className="cmpa-h1 mx-auto mt-7 max-w-[20ch] text-white lg:mx-0">Google Business Profile audit</h1>

              <p className="mx-auto mt-5 max-w-[26ch] text-[24px] leading-[1.2] font-semibold tracking-[-0.6px] sm:text-[28px] lg:mx-0">
                <span className="cmpa-grad-text">Why isn&rsquo;t my business showing up on Google Maps?</span>
              </p>

              <p className="cmpa-lead mx-auto mt-6 max-w-[54ch] lg:mx-0">
                Paste your Google Maps link to run 50+ checks. See where you rank at nine nearby points,
                compare local competitors, find missing citations and get a 30-day plan. You don&rsquo;t
                need to connect your Google account.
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
              <p className="mt-4 text-[13px] text-white/60">
                FreeSERP account and paid access required. A full audit uses 95 credits.
              </p>
            </div>

            <HeroMap />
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

        {/* The demo scores the same eight areas and weights as the rubric below. */}
        <DemoSection
          title="Try the Google Business Profile audit tool"
          sub="Explore a sample listing. Changes here only affect this preview."
        >
          <GbpAuditDemo />
        </DemoSection>

        {/* ── definition ── */}
        <section id="what" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead label="Basics" name="Definition" title="What is a Google Business Profile (GMB) audit?" />
            <div className="cmpa-lead mx-auto mt-6 max-w-[68ch] space-y-4 text-center">
              <p>
                A Google Business Profile audit checks the details customers see on Maps, compares
                nearby competitors and suggests fixes. Google My Business (GMB) is the former name for
                Google Business Profile (GBP). A GMB audit and a GBP audit cover the same listing.
              </p>
              <p>
                FreeSERP&rsquo;s audit reads the public listing from a Google Maps link, so you never
                connect a Google account and it works on any public listing, yours or a
                competitor&rsquo;s. It runs 50+ checks across the profile, reviews, keywords, photos,
                posts, website and local citations, maps where you rank on a 3×3 grid and turns what
                failed into a 30-day plan. It reads public signals, not every factor Google uses to
                rank.
              </p>
            </div>

            <div className="cmpa-soft mx-auto mt-10 max-w-[900px] p-6 sm:p-8">
              <h3 className="text-[19px] font-semibold tracking-[-0.6px]">GBP audit versus a full local SEO audit</h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--body)]">
                A GBP audit focuses on your listing and nearby competition. A Maps scan shows where you
                appeared for one search. A full local SEO audit also studies site architecture, local
                landing pages, links and conversions.
              </p>
              <div className="cmpa-table-scroll mt-5">
                <table className="cmpa-table">
                  <thead>
                    <tr>
                      <th scope="col">Check</th>
                      <th scope="col">What it covers</th>
                      <th scope="col">In FreeSERP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCOPES.map((r) => (
                      <tr key={r.name}>
                        <th scope="row">{r.name}</th>
                        <td>{r.covers}</td>
                        <td>
                          <InLink href={r.where.href}>{r.where.text}</InLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[14px] leading-[1.6] text-[var(--muted)]">
                For deeper website checks, use the <InLink href="/audit-suite">Audit Suite</InLink>.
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
              title="What the GMB audit checks"
              sub="50+ checks in eight areas. Google ranks the local pack on relevance, distance and prominence; the audit checks the public signals you control behind them. Tiles that group two areas show each area's own weight. The full checklist and rubric follow."
            />
            <p className="mt-5 text-center">
              <span className="gma-example">Example report · illustrative figures</span>
            </p>

            <div className="gma-bento mt-12">
              {/* Profile */}
              <article className="cmpa-card gma-tile gma-span-3">
                <TileHead icon={Store} name="Profile & keywords" sub="16 checks · profile 9, keywords 7" weight="14% + 11%" />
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
                <TileHead icon={Camera} name="Photos & activity" sub="8 checks · photos 4, activity 4" weight="5% + 6%" />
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

              {/* Citations — the heaviest area, so it gets its own full-width tile */}
              <article className="cmpa-card gma-tile gma-span-6">
                <TileHead icon={Building2} name="Local citations" sub="2 checks · presence on local directories" weight="30%" />
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <div className="gma-check">
                    <span>
                      Listed on local citation directories <small>· 4 of 10</small>
                    </span>
                    <StatusChip s="warn" />
                  </div>
                  <div className="gma-check">
                    <span>
                      Listed where competitors are <small>· missing from 3</small>
                    </span>
                    <StatusChip s="fail" />
                  </div>
                </div>
                <p className="mt-4 text-[12.5px] leading-[1.5] text-[var(--muted)]">
                  A presence check on the directories checked, not a full name, address and phone audit.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── why you're not showing: missing listing vs. not ranking, then the evidence ── */}
        <section id="causes" className="scroll-mt-24 pt-20 sm:pt-28">
          <div className={WRAP}>
            <SectionHead
              label="Causes"
              name="Not on the map?"
              title="Why is my business not showing up on Google Maps?"
              sub="First separate a missing listing from a visible profile that doesn't rank for a particular service or location."
            />
            <div className="cmpa-soft mx-auto mt-10 max-w-[900px] p-6 sm:p-8">
              <p className="text-[15px] leading-[1.6]">
                Search for your exact business name and location first. If your listing appears by name
                but misses a service search, compare the keyword and location. If it is missing by name
                too, check your profile status before working on rankings.
              </p>
            </div>
            <div className="cmpa-table-scroll mt-8">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Possible explanation</th>
                    <th scope="col">Check in the report</th>
                    <th scope="col">What to do next</th>
                  </tr>
                </thead>
                <tbody>
                  {CAUSES.map((c) => (
                    <tr key={c.title}>
                      <th scope="row">{c.title}</th>
                      <td>{c.check}</td>
                      <td>{c.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-8 max-w-[72ch] text-center text-[14.5px] leading-[1.6] text-[var(--body)]">
              Google&rsquo;s own help:{" "}
              <ExtLink href="https://support.google.com/business/answer/145585">find your business on Google</ExtLink> and{" "}
              <ExtLink href="https://support.google.com/business/answer/7091">how local ranking works</ExtLink>. To watch an area over
              time, use <InLink href="/google-maps-rank-tracker">Google Maps Tracker</InLink>. For the signals behind these, read our
              guide to <InLink href="/blog/google-maps-ranking-factors-freeserp">Google Maps ranking factors</InLink>.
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
              sub="What the report shows in each area and the action it usually leads to."
            />
            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Area</th>
                    <th scope="col">What the report shows</th>
                    <th scope="col">Recommended action</th>
                  </tr>
                </thead>
                <tbody>
                  {CHECKLIST.map((r) => (
                    <tr key={r.area}>
                      <th scope="row">{r.area}</th>
                      <td>{r.what}</td>
                      <td>{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-6 max-w-[66ch] text-center text-[14px] leading-[1.6] text-[var(--muted)]">
              The website checks cover the homepage and the pages for your services and town. For a
              full site audit, use the <InLink href="/audit-suite">Audit Suite</InLink>. See also
              Google&rsquo;s{" "}
              <ExtLink href="https://support.google.com/business/answer/3038177">guidelines for representing your business</ExtLink>{" "}
              and the{" "}
              <ExtLink href="https://support.google.com/contributionpolicy/answer/7422880">Maps review policy</ExtLink>.
            </p>
          </div>
        </section>

        {/* ── how the score adds up ── */}
        <section id="rubric" className="scroll-mt-24 py-20 sm:py-28">
          <div className={WRAP}>
            <SectionHead
              label="Score"
              name="How it adds up"
              title="How we calculate your GBP audit score"
              sub="Each check passes, warns or fails. Each of the eight areas is weighted. The total lands on a plain verdict. These are FreeSERP's thresholds and weights — Google does not publish any."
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
                    <th scope="col">Illustrative rule</th>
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
            <p className="mt-4 text-[13px] leading-[1.55] text-[var(--muted)]">
              51 standard scored checks, plus one conditional closed-status check and six manual photo
              checks. These are FreeSERP thresholds; Google does not publish these weights.
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-[var(--body)]">
              <b className="font-semibold text-[var(--ink)]">The calculation:</b> pass = 1, warning = ½,
              fail = 0. Unavailable and manual items are left out. Each area&rsquo;s verified checks are
              averaged by their weight, multiplied by the area&rsquo;s weight and summed. If a whole area
              has no verified checks, its weight is dropped and the other areas are rescaled. With no
              verified checks at all, no score is shown.
            </p>

            <div className="cmpa-soft mt-10 p-6 sm:p-10">
              <h3 className="text-[19px] font-semibold tracking-[-0.6px]">What the score cannot tell you</h3>
              <ul className="mt-5 space-y-3">
                <Point>
                  The score is a FreeSERP diagnostic. It cannot predict a local pack position, prove why
                  Google ranked a competitor, measure every backlink or guarantee results.
                </Point>
                <Point>
                  {/* One span: Point is a flex row, so bare text and links would split into columns. */}
                  <span>
                    A nine-point scan represents one keyword, one area and one time: 3×3 points, 1 km
                    from the business to each edge. For a wider area, track bigger
                    grids (up to 21×21) in{" "}
                    <InLink href="/google-maps-rank-tracker">Google Maps Tracker</InLink>, and see our{" "}
                    <InLink href="/blog/hyperlocal-seo-strategy-guide-2026-freeserp">hyperlocal SEO guide</InLink>.
                  </span>
                </Point>
                <Point>
                  A public audit reads available listing details. Owner-authorized tools may also access
                  private performance information. FreeSERP cannot confirm calls, direction requests,
                  verification, restrictions or every missing review from a public scan.
                </Point>
                <Point>
                  Google shares a photo count but no photo dates or types, so new, team, premises and
                  product photos, regular uploads and video are flagged as manual checks for you to do
                  yourself and never scored.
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
        <section id="competitors" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2`}>
            <div>
              <span className="cmpa-tag">
                <b>Compare</b>
                The map around you
              </span>
              <h2 className="cmpa-h2 mt-5">Compare your listing with local competitors</h2>
              <p className="cmpa-lead mt-4 max-w-[52ch]">
                The audit reads the Maps results for your keyword at the business location and lines
                your profile up against them, so a review count is never judged in a vacuum.
              </p>
              <p className="mt-4 max-w-[52ch] text-[14.5px] leading-[1.6] text-[var(--body)]">
                Any publicly accessible listing can be audited without connecting its owner&rsquo;s
                Google account. Private performance figures, and verification or suspension status,
                are outside this audit. With too few competitors to compare, those checks show as Not
                verified.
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
              <p className="mb-3 text-[12.5px] leading-[1.5] text-[var(--muted)]">
                Example scan for &ldquo;dentist&rdquo; at the business location, Dec 15, 2026. 3
                competitors measured; their median is 260 reviews, a benchmark rather than a quota.
              </p>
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
              title="Your 30-day GBP audit action plan"
              sub="Every task comes from a check that failed or warned, with the finding behind it. Urgent details come first. The plan says what to fix and why — it doesn't promise a ranking."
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
                      <Point key={t.task}>
                        <span>
                          {t.href ? <InLink href={t.href}>{t.task} in Maps Tracker</InLink> : t.task}
                          <small className="mt-0.5 block text-[12px] text-[var(--muted)]">{t.from}</small>
                        </span>
                      </Point>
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
            <SectionHead label="Setup" name="How it works" title="How to audit a Google Business Profile" />
            <div className="cmpa-steps mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <div key={s.n} id={`step-${i + 1}`} className="cmpa-card flex scroll-mt-24 flex-col p-7">
                  <span className="cmpa-step-n">{s.n}</span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.5px]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">{s.text}</p>
                  {i === 2 && (
                    <a href="#sample" className="mt-3 text-[14px] font-medium text-[var(--accent)] underline underline-offset-2">
                      See the sample report
                    </a>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="cmpa-soft p-6 sm:p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">How often to audit</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  Review the listing after important changes to location, phone, categories or hours.
                  Re-run at the end of the 30-day plan or after a meaningful set of fixes. Each report
                  dates its data; a re-run within 10 days reuses the stored listing and reviews, so a new
                  change shows once fresh data is fetched.
                </p>
              </div>
              <div className="cmpa-soft p-6 sm:p-7">
                <h3 className="text-[17px] font-semibold tracking-[-0.5px]">Public versus owner data</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--body)]">
                  A public audit reads available listing details. Owner-authorized tools may also access
                  private performance information. FreeSERP cannot confirm calls, direction requests,
                  verification, restrictions or every missing review from a public scan.
                </p>
              </div>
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
          id="sample"
          copy={{
            ...SAMPLE_REPORTS.maps.copy,
            note: "Example data for a fictional business, Brightpeak Dental Studio — a different example from the demo above. Opens in a new tab. Google Business Profile audits need paid access.",
          }}
          spacing="pb-20 sm:pb-28"
        />

        {/* ── tool comparison, before pricing ── */}
        <section id="compare" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Compare"
              name="Other tools"
              title="Compare Google Business Profile audit tools"
              sub={`Published entry offers and documented features, reviewed ${COMPARE_DATE}. Areas and checks are counted differently by each tool, so they aren't compared one-for-one.`}
            />
            <div className="cmpa-table-scroll mt-12">
              <table className="cmpa-table">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Starting access</th>
                    <th scope="col">Documented scope</th>
                    <th scope="col">Useful when…</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOLS.map((t) => (
                    <tr key={t.name}>
                      <th scope="row">
                        {t.href.startsWith("/") ? t.name : <ExtLink href={t.href}>{t.name}</ExtLink>}
                      </th>
                      <td>{t.access}</td>
                      <td>{t.scope}</td>
                      <td>{t.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-6 max-w-[72ch] text-center text-[13px] leading-[1.6] text-[var(--muted)]">
              FreeSERP is our product. Other tools&rsquo; offers change often; check each one&rsquo;s
              current terms before you choose.
            </p>
          </div>
        </section>

        {/* ── pricing ── */}
        <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
          <div className={WRAP}>
            <SectionHead
              label="Pricing"
              name="Credits"
              title="Google Business Profile audit pricing"
              sub={`Audits run on every paid plan, on one balance with rank tracking, AI visibility, site audits and keyword research. Paid access starts with ${LITE_LINE}, enough for one full audit a month.`}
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
              One Google Maps link, 50+ checks, a 3×3 rank grid and a 30-day plan. FreeSERP account
              and paid access required; a full audit uses 95 credits.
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
        <div className="gma-map" role="img" aria-label={`Example rank grid for “dentist”: #${GRID[4]} at the business, top 3 at ${TOP3} of 9 points, top 20 results searched at each point`}>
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
              <span>– outside top 20</span>
            </div>
            <div className="mt-1.5 text-[11.5px] leading-[1.4] text-[var(--muted)]">
              Example scan · &ldquo;dentist&rdquo; · #{GRID[4]} at the center · top 20 searched per point.
              A point that fails to load shows as Not scanned.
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
