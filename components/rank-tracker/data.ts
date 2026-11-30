export type WhyCallout = { title: string; desc: string; img?: string; alt?: string };

export const WHY_CALLOUTS: WhyCallout[] = [
  {
    title: "Positions Without Personalization",
    desc: "Your own browser history and Google account nudge your pages upward, so every manual search flatters you. The rank tracker queries from a clean, neutral server, so the position it records is the one a new searcher would actually see.",
    img: "/serp-image/eye.png",
    alt: "rank-tracker — depersonalized keyword positions, free of browser bias",
  },
  {
    title: "Local Tracking by Country and City",
    desc: "The same keyword can rank on page 1 in one market and page 3 in another. Run one-off checks for any supported country, and set a tracking project to a specific city when you need to follow local rankings where your customers search.",
    img: "/serp-image/globes.png",
    alt: "rank-tracker — local rank tracking by country and city",
  },
  {
    title: "Desktop and Mobile, Tracked Separately",
    desc: "Google builds a different results page for phones and desktops, so one keyword can hold two different positions. Tracking both shows which device is costing you clicks.",
    img: "/serp-image/layers.png",
    alt: "rank-tracker — separate mobile and desktop rank tracking",
  },
  {
    title: "Top 100 Positions and SERP Features",
    desc: "Manual checking stops at page 1. The tracker records where you sit in the top 100, which URL is ranking, and which SERP features appear for the keyword, so you know how far you have to climb and what you are competing with.",
    img: "/serp-image/bars-sort.png",
    alt: "rank-tracker — top 100 positions, ranking URL and SERP features",
  },
  {
    title: "Ranking History and Alerts",
    desc: "One check is a snapshot; tracking is a trend. Saved projects keep a position history for every keyword and can alert you when a keyword moves sharply or drops off page 1, so a slide never goes unnoticed for weeks.",
    img: "/serp-image/pending.png",
    alt: "rank-tracker — keyword position history and rank-change alerts",
  },
];

export type UseCase = { title: string; desc: string; img?: string; alt?: string };

export const USE_CASES: UseCase[] = [
  {
    title: "Solo SEOs and Freelancers",
    desc: "Keep a running record of every client keyword without paying for an enterprise suite. Export rankings as a PDF or CSV and drop them straight into your monthly report, with position changes already laid out.",
    img: "/serp-image/user.png",
    alt: "rank-tracker — for solo SEOs and freelancers",
  },
  {
    title: "Small Business Owners",
    desc: "Watch the handful of searches that bring in customers and see whether they are moving up or down each week. No complicated setup — just your real position, not the inflated one your own browser shows you.",
    img: "/serp-image/home.png",
    alt: "rank-tracker — for small business owners",
  },
  {
    title: "Agencies Managing Many Sites",
    desc: "Give every client its own project with its own country, city and device targeting. Pull a live rank snapshot in seconds during a sales call, then share a read-only link once the retainer starts.",
    img: "/serp-image/briefcase.png",
    alt: "rank-tracker — for agencies tracking rankings across clients",
  },
  {
    title: "Local and Multi-Location Businesses",
    desc: "Rankings for \"near me\" style searches change from city to city. Track each location's target keywords in the market it serves so you can see which branch is winning locally and which needs work.",
    img: "/serp-image/bullseye-arrow.png",
    alt: "rank-tracker — local rank tracking for multi-location businesses",
  },
  {
    title: "Content and Editorial Teams",
    desc: "See whether a new article, a refresh or a rewrite actually moved the needle. Position history shows the before and after for every keyword the page targets, and the ranking URL shows which page Google prefers.",
    img: "/serp-image/layers.png",
    alt: "rank-tracker — for content teams measuring the impact of updates",
  },
  {
    title: "In-House SEO Teams",
    desc: "Track your own keywords alongside the competitors you lose to, spot SERP feature changes early, and catch ranking drops after an algorithm update before they show up as lost traffic.",
    img: "/serp-image/trophy.png",
    alt: "rank-tracker — for in-house SEO teams monitoring competitors",
  },
];
