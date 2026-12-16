/**
 * AEO & GEO changes published from the admin (backend GET /api/public/aeo): extra JSON-LD per page and
 * /llms.txt. Cached 60s, so a published change is live within about a minute with no deploy. If the
 * backend can't be reached, nothing extra is added and /llms.txt is a 404.
 */
const API = (process.env.NEXT_PUBLIC_API_URL ?? "https://api-v2.freeserp.com").replace(/\/$/, "");

export type AeoPublished = { schema: Record<string, Record<string, unknown>[]>; llmsTxt: string | null };

export async function getAeoPublished(): Promise<AeoPublished> {
  try {
    const res = await fetch(`${API}/api/public/aeo`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (res.ok) return (await res.json()) as AeoPublished;
  } catch {
    // Backend down or slow: the site as coded.
  }
  return { schema: {}, llmsTxt: null };
}

/** JSON for inside a <script> tag: "<" escaped, so the text can't close the tag. */
export const scriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
