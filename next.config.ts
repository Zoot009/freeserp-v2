import type { NextConfig } from "next";

// The app lives on its own host; the marketing site has no /login, /signup or /dashboard.
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.freeserp.com").replace(/\/+$/, "");

// User-created and team-only pages: never indexed, whatever their own metadata
// says (the pages set robots metadata too; this covers every path under them,
// including ones added later).
const NOINDEX_PATHS = ["/team-b4ada0c0962365f0cd6a669c", "/ai-chat/build", "/s"];

const nextConfig: NextConfig = {
  async headers() {
    return NOINDEX_PATHS.map((p) => ({
      source: `${p}/:path*`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },

  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },

      // Old and mistyped tool URLs (all 404'd). Permanent: these are public pages,
      // so the new address should inherit whatever the old one had.
      { source: "/ranking-checker", destination: "/website-ranking-checker", permanent: true },
      { source: "/rank-checker", destination: "/website-ranking-checker", permanent: true },
      { source: "/keyword-rank-checker", destination: "/serp-checker", permanent: true },
      { source: "/serp-dashboard", destination: "/serp-checker", permanent: true },
      { source: "/google-map-audit", destination: "/google-maps-audit", permanent: true },
      { source: "/maps-rank-tracker", destination: "/google-maps-rank-tracker", permanent: true },
      { source: "/google-maps-tracker", destination: "/google-maps-rank-tracker", permanent: true },
      { source: "/audit-site", destination: "/site-audit", permanent: true },
      { source: "/onpage-audit", destination: "/page-audit", permanent: true },
      { source: "/on-page-audit", destination: "/page-audit", permanent: true },
      { source: "/chat-ai", destination: "/ai-chat", permanent: true },
      { source: "/ranking-tracker", destination: "/rank-tracker", permanent: true },
      { source: "/rank-tracking-tools.", destination: "/rank-tracking-tools", permanent: true },

      // Landing pages renamed in git history (landing → free-serp-checker,
      // landing2 → rank-tracking-tools; landing1 was folded into the same lander).
      { source: "/landing", destination: "/free-serp-checker", permanent: true },
      { source: "/landing/:lang", destination: "/free-serp-checker/:lang", permanent: true },
      { source: "/landing1/:lang", destination: "/free-serp-checker/:lang", permanent: true },
      { source: "/landing2", destination: "/rank-tracking-tools", permanent: true },

      // App pages typed on the marketing domain. Temporary: they point at another
      // host, and a cached 308 would be hard to take back.
      { source: "/login", destination: `${APP_URL}/login`, permanent: false },
      { source: "/signup", destination: `${APP_URL}/signup`, permanent: false },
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
