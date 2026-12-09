import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("page-audit");

export async function generateMetadata() {
  return withSeoMeta("/page-audit", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="page-audit" />;
}
