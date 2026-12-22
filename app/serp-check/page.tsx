import type { Metadata } from "next";
import { ALL_LOCATIONS } from "@/components/site/locations";
import { SerpResults, type CheckQuery } from "@/components/serp-checker/SerpResults";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const COUNTRIES = new Set(ALL_LOCATIONS.map((l) => l.code));
const one = (v: string | string[] | undefined) => ((Array.isArray(v) ? v[0] : v) ?? "").trim();

function readQuery(sp: Awaited<SearchParams>): CheckQuery {
  const country = one(sp.country).toLowerCase();
  const from = one(sp.from);
  return {
    keyword: one(sp.keyword).slice(0, 200),
    country: COUNTRIES.has(country) ? country : "us",
    device: one(sp.device) === "mobile" ? "mobile" : "desktop",
    domain: one(sp.domain).slice(0, 200),
    // Only our own paths (it names the tool in analytics).
    from: /^\/[a-z0-9/-]*$/i.test(from) && !from.startsWith("//") ? from : "/serp-checker",
  };
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { keyword } = readQuery(await searchParams);
  return {
    title: keyword ? `Results for “${keyword}” | FreeSERP SERP Checker` : "Google SERP results | FreeSERP",
    // One page per search: nothing here for search engines to index.
    robots: { index: false, follow: false },
  };
}

export default async function SerpCheckPage({ searchParams }: { searchParams: SearchParams }) {
  const q = readQuery(await searchParams);
  // A new search remounts the results, so its state starts fresh.
  return <SerpResults key={`${q.keyword}|${q.country}|${q.device}|${q.domain}`} q={q} />;
}
