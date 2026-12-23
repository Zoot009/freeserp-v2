import { ResultsSkeleton, SearchesLeft } from "@/components/serp-checker/SerpResults";

// Shown the moment a form sends the visitor here, until the page renders.
export default function Loading() {
  return (
    <>
      <SearchesLeft />
      <div className="fs-skel" style={{ height: 136, borderRadius: 14 }} />
      <ResultsSkeleton />
    </>
  );
}
