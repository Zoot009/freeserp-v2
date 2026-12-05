import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/sanity";
import { TOOL_PAGES } from "@/components/tool-page/pages";
import { CHANNELS } from "@/components/ai-chat/channels";
import { HREFLANG, LANGS, pageUrl } from "@/components/rank-tracker/copy";

// The marketing site's canonical origin. Hardcoded on purpose — freeserp.com is
// fixed across environments, and a sitemap must always point at the production
// domain. Matches `metadataBase` in app/layout.tsx.
const SITE = "https://freeserp.com";

// Re-render the sitemap alongside the blog so new posts appear within a minute
// without a rebuild (mirrors `revalidate` in app/blog/page.tsx).
export const revalidate = 60;

/** Parse an ISO date, falling back to "now" for missing/garbage values. */
function safeDate(iso?: string): Date {
  if (!iso) return new Date();
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE}/serp-checker`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // /rank-tracker in English, Spanish and Portuguese, each naming the others
    // (the same hreflang set the pages carry).
    ...LANGS.map((lang) => ({
      url: pageUrl(lang),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [HREFLANG[l], pageUrl(l)])) },
    })),
    {
      url: `${SITE}/website-ranking-checker`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // The AI chatbot demo and its channel pages. Not the ad pages (/ai-chat/<code>) or build pages: never indexed.
    ...["/ai-chat", ...Object.values(CHANNELS).map((c) => c.path)].map((p) => ({
      url: `${SITE}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    // Product and suite pages (each canonical to itself, indexable).
    ...["/google-maps-audit", "/aeo-geo-audit", "/ai-rank-tracker", "/competitor-analysis", "/tracking-suite", "/audit-suite", "/rank-tracking-tools"].map((p) => ({
      url: `${SITE}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...["/pricing", "/contact"].map((p) => ({
      url: `${SITE}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${SITE}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${SITE}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE}/refund-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // The blog's author page (indexable, canonical to itself).
    {
      url: `${SITE}/author/prasad-pol`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  let posts: Awaited<ReturnType<typeof getAllPosts>> = [];
  try {
    posts = await getAllPosts();
  } catch {
    // Sanity unreachable — ship the static routes rather than failing the sitemap.
  }

  const postRoutes: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${SITE}/blog/${p.slug.current.toLowerCase()}`,
      lastModified: safeDate(p.publishedAt),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const toolRoutes: MetadataRoute.Sitemap = Object.values(TOOL_PAGES).map((p) => ({
    url: `${SITE}${p.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...postRoutes];
}
