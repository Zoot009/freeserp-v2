import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("keyword-research");

export async function generateMetadata() {
  return withSeoMeta("/keyword-research", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="keyword-research" />;
}
