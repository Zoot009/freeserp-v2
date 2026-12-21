import type { NextConfig } from "next";

// The app lives on its own host; the marketing site has no /login, /signup or /dashboard.
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.freeserp.com").replace(/\/+$/, "");

// User-created and team-only pages: never indexed, whatever their own metadata
// says (the pages set robots metadata too; this covers every path under them,
// including ones added later).
const NOINDEX_PATHS = ["/team-b4ada0c0962365f0cd6a669c", "/ai-chat/build", "/s"];

const nextConfig: NextConfig = {
  // A self-contained server (.next/standalone) for our own VPS; Vercel ignores it.
  output: "standalone",

  async headers() {
    return NOINDEX_PATHS.map((p) => ({
      source: `${p}/:path*`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },

  // Retired / mistyped public URLs: 301, the long-standing permanent code every
  // crawler and SEO tool reads as "moved for good" (Next's `permanent: true`
  // sends 308, which Google treats the same; 301 is explicit). Links into the
  // app stay 307: another host, and a cached permanent redirect can't be undone.
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy", statusCode: 301 },
      { source: "/terms-of-service", destination: "/terms", statusCode: 301 },

      // Old and mistyped tool URLs (all 404'd). Permanent: these are public pages,
      // so the new address should inherit whatever the old one had.
      { source: "/ranking-checker", destination: "/website-ranking-checker", statusCode: 301 },
      { source: "/rank-checker", destination: "/website-ranking-checker", statusCode: 301 },
      { source: "/keyword-rank-checker", destination: "/serp-checker", statusCode: 301 },
      { source: "/serp-dashboard", destination: "/serp-checker", statusCode: 301 },
      { source: "/google-map-audit", destination: "/google-maps-audit", statusCode: 301 },
      { source: "/maps-rank-tracker", destination: "/google-maps-rank-tracker", statusCode: 301 },
      { source: "/google-maps-tracker", destination: "/google-maps-rank-tracker", statusCode: 301 },
      { source: "/audit-site", destination: "/site-audit", statusCode: 301 },
      { source: "/onpage-audit", destination: "/page-audit", statusCode: 301 },
      { source: "/on-page-audit", destination: "/page-audit", statusCode: 301 },
      { source: "/chat-ai", destination: "/ai-chat", statusCode: 301 },
      { source: "/ranking-tracker", destination: "/rank-tracker", statusCode: 301 },
      { source: "/rank-tracking-tools.", destination: "/rank-tracking-tools", statusCode: 301 },
      // Five app-directory listings (positioniseverything.net, thegeeksclub.com,
      // freedom251.com, mefmobile.org, samsungmobileuspress.com) link here with a
      // stray semicolon; found in the Dec 2026 backlink audit.
      { source: "/pricing;", destination: "/pricing", statusCode: 301 },

      // Addresses people type or other sites link (all 404'd on 2026-12-03).
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/support", destination: "/contact", statusCode: 301 },
      { source: "/terms-and-conditions", destination: "/terms", statusCode: 301 },
      { source: "/cookie-policy", destination: "/privacy", statusCode: 301 },
      { source: "/keyword-tracker", destination: "/rank-tracker", statusCode: 301 },
      { source: "/google-rank-checker", destination: "/website-ranking-checker", statusCode: 301 },
      { source: "/sitemap", destination: "/sitemap.xml", statusCode: 301 },

      // Landing pages renamed in git history (landing → free-serp-checker,
      // landing2 → rank-tracking-tools; landing1 was folded into the same lander).
      { source: "/landing", destination: "/free-serp-checker", statusCode: 301 },
      { source: "/landing/:lang", destination: "/free-serp-checker/:lang", statusCode: 301 },
      { source: "/landing1/:lang", destination: "/free-serp-checker/:lang", statusCode: 301 },
      { source: "/landing2", destination: "/rank-tracking-tools", statusCode: 301 },

      // App pages typed on the marketing domain. Temporary: they point at another
      // host, and a cached 308 would be hard to take back.
      { source: "/login", destination: `${APP_URL}/login`, permanent: false },
      { source: "/signup", destination: `${APP_URL}/signup`, permanent: false },
      { source: "/register", destination: `${APP_URL}/signup`, permanent: false },
      { source: "/sign-up", destination: `${APP_URL}/signup`, permanent: false },
      { source: "/signin", destination: `${APP_URL}/login`, permanent: false },
      { source: "/sign-in", destination: `${APP_URL}/login`, permanent: false },
      { source: "/app", destination: APP_URL, permanent: false },
      { source: "/dashboard", destination: `${APP_URL}/dashboard`, permanent: false },
      { source: "/dashboard/:path*", destination: `${APP_URL}/dashboard/:path*`, permanent: false },
    ];
  },

  // React Compiler adds noticeable overhead in dev mode (1–3s per route on first hit).
  // Leave it off here; enable in prod via build flags if you want the runtime win.
  reactCompiler: false,

  // Tell Next which external image hosts we use so it can cache/optimize them.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
