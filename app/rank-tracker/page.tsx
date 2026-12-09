import { RankTrackerPage, rankTrackerMetadata } from "@/components/rank-tracker/RankTrackerPage";
import { withSeoMeta } from "@/lib/seoMeta";

// English. Spanish and Portuguese: app/es/rank-tracker and app/pt/rank-tracker.
const baseMetadata = rankTrackerMetadata("en");

export async function generateMetadata() {
  return withSeoMeta("/rank-tracker", baseMetadata);
}

export default function Page() {
  return <RankTrackerPage lang="en" />;
}
