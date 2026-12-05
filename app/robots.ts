import type { MetadataRoute } from "next";

// Canonical origin — hardcoded for the same reason as in app/sitemap.ts.
const SITE = "https://freeserp.com";

// Private and internal pages: user-made pages, team case studies, and app paths
// (on this host /dashboard only redirects to the app). Kept out of crawls to save
// crawl budget; they are noindex as well (next.config NOINDEX_PATHS). NOT a
// security measure: robots.txt is public and only polite bots read it. "/team-"
// is a prefix on purpose: the full team path is unguessable, never list it here.
// Same list as freeserp-frontend-v2/public/robots.txt.
const PRIVATE_PATHS = ["/dashboard", "/flow", "/billing", "/share/", "/team-", "/ai-chat/build/", "/s/"];

// Named so the allow-list reads as a decision, not an accident of "*": search
// engines, link previews, and the AI answer/discovery crawlers we want citing us.
// Each carries PRIVATE_PATHS too: a crawler obeys only the most specific group
// that names it, so a named bot would otherwise skip the "*" rules.
const ALLOWED_BOTS = [
  // Search engines and link previews
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "facebookexternalhit",
  // AI search / answer engines (fetch pages to cite them)
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  // AI training crawlers — allowed on purpose
  "GPTBot",
  "Google-Extended",
  "ClaudeBot",
  "Applebot-Extended",
];

// Third-party SEO-index crawlers we get nothing from: Majestic (MJ12bot), Moz
// (DotBot) and Ahrefs (AhrefsBot), all of which honour robots.txt. Blocking them
// only stops them reading this site; links to us from other sites are still found
// by crawling those. Sogou and Yisou (Chinese search, no market for us) are listed
// too, but don't reliably obey robots.txt: the Vercel firewall rule denying their
// user agents is what actually stops them.
const BLOCKED_BOTS = ["MJ12bot", "DotBot", "AhrefsBot", "Sogou web spider", "YisouSpider"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // No `allow: "/"` beside the disallows: first-match parsers (Python's
      // robotparser, simpler crawlers) would read it first and allow everything.
      // Anything not disallowed is allowed anyway.
      { userAgent: "*", disallow: PRIVATE_PATHS },
      ...ALLOWED_BOTS.map((userAgent) => ({ userAgent, disallow: PRIVATE_PATHS })),
      ...BLOCKED_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
