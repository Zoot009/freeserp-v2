import { RankTrackerPage, rankTrackerMetadata } from "@/components/rank-tracker/RankTrackerPage";

// Brazilian Portuguese /rank-tracker, for searches like "rank tracker grátis".
export const metadata = rankTrackerMetadata("pt");

export default function Page() {
  return <RankTrackerPage lang="pt" />;
}
