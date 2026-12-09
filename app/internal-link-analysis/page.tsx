import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("internal-link-analysis");

export async function generateMetadata() {
  return withSeoMeta("/internal-link-analysis", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="internal-link-analysis" />;
}
