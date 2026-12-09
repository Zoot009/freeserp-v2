import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("google-maps-rank-tracker");

export async function generateMetadata() {
  return withSeoMeta("/google-maps-rank-tracker", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="google-maps-rank-tracker" />;
}
