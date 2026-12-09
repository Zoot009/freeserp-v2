import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("youtube-rank-tracker");

export async function generateMetadata() {
  return withSeoMeta("/youtube-rank-tracker", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="youtube-rank-tracker" />;
}
