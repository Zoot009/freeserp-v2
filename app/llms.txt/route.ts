import { getAeoPublished } from "@/lib/aeo";

// /llms.txt, published from the admin's AEO & GEO Optimizer (no deploy needed). 404 until one is published.
export async function GET() {
  const { llmsTxt } = await getAeoPublished();
  if (!llmsTxt) return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(llmsTxt, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
