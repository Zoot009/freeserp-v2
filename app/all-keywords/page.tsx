import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("all-keywords");

export async function generateMetadata() {
  return withSeoMeta("/all-keywords", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="all-keywords" />;
}
