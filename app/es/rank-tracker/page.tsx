import { RankTrackerPage, rankTrackerMetadata } from "@/components/rank-tracker/RankTrackerPage";

// Spanish /rank-tracker, for searches like "rank tracker gratis".
export const metadata = rankTrackerMetadata("es");

export default function Page() {
  return <RankTrackerPage lang="es" />;
}
