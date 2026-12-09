import type { Metadata } from "next";

/**
 * Titles and meta descriptions published from the admin's Search Performance
 * actions (backend GET /api/public/seo-meta), laid over a page's own metadata.
 * Cached 60s, so a published change is live within about a minute with no
 * deploy. If the backend can't be reached, the page keeps the metadata in code.
 */
const API = (process.env.NEXT_PUBLIC_API_URL ?? "https://api-v2.freeserp.com").replace(/\/$/, "");

type Override = { title?: string; description?: string };

export async function withSeoMeta(path: string, base: Metadata): Promise<Metadata> {
  let o: Override | undefined;
  try {
    const res = await fetch(`${API}/api/public/seo-meta`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (res.ok) o = ((await res.json()) as Record<string, Override>)[path];
  } catch {
    // Backend down or slow: the code's metadata stands.
  }
  if (!o?.title && !o?.description) return base;
  const set = { ...(o.title && { title: o.title }), ...(o.description && { description: o.description }) };
  return {
    ...base,
    ...set,
    ...(base.openGraph && { openGraph: { ...base.openGraph, ...set } }),
    ...(base.twitter && { twitter: { ...base.twitter, ...set } }),
  };
}
