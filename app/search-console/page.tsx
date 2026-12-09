import { ToolPage } from "@/components/tool-page/ToolPage";
import { toolMetadata } from "@/components/tool-page/pages";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata = toolMetadata("search-console");

export async function generateMetadata() {
  return withSeoMeta("/search-console", baseMetadata);
}

export default function Page() {
  return <ToolPage slug="search-console" />;
}
