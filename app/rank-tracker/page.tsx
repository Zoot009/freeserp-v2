import { RankTrackerPage, rankTrackerMetadata } from "@/components/rank-tracker/RankTrackerPage";

// English. Spanish and Portuguese: app/es/rank-tracker and app/pt/rank-tracker.
export const metadata = rankTrackerMetadata("en");

export default function Page() {
  return <RankTrackerPage lang="en" />;
}
