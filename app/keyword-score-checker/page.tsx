import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("keyword-score-checker");

export async function generateMetadata() {
  return withSeoMeta("/keyword-score-checker", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="keyword-score-checker" />;
}
