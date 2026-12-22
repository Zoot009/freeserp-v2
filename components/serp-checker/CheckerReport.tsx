/**
 * Helpers shared by the SERP results views: host matching for "Your site"
 * rows and the labels for detected SERP features.
 */

/** Detected SERP features. null = the source didn't say ("Unavailable"). */
export type ReportFeatures = string[] | null;

/** "https://www.a.com/x" or "a.com" → "a.com"; "" when it isn't a host. */
export function normalizeHost(raw: string): string {
  const s = raw.trim().toLowerCase();
  if (!s) return "";
  try {
    return new URL(s.includes("://") ? s : `https://${s}`).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Same host or a subdomain of it, at a dot boundary: "notstride.example" never matches "stride.example". */
export function hostMatches(url: string, target: string): boolean {
  const host = normalizeHost(url);
  return !!target && !!host && (host === target || host.endsWith(`.${target}`));
}

/** Backend `serpFeatures` → the labels shown under "Detected features". */
export function featureLabels(f: Record<string, unknown> | null | undefined): ReportFeatures {
  if (!f) return null;
  const out: string[] = [];
  if (f.aiOverview || (f.aiOverviewData as { present?: boolean } | undefined)?.present) out.push("AI Overview");
  if (f.featuredSnippet) out.push("Featured snippet");
  if (Array.isArray(f.peopleAlsoAsk) && f.peopleAlsoAsk.length) out.push("People also ask");
  if (f.localPack) out.push("Local pack");
  if (f.imagePack) out.push("Images");
  if (f.videoPack) out.push("Video");
  return out;
}
