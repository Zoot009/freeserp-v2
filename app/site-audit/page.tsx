import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("site-audit");

export async function generateMetadata() {
  return withSeoMeta("/site-audit", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="site-audit" />;
}
