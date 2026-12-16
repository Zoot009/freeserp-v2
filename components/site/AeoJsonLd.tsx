"use client";

import { usePathname } from "next/navigation";
import { scriptJson } from "@/lib/aeo";

/**
 * The structured data published from the admin's AEO & GEO Optimizer for the page being rendered. The root
 * layout passes every page's blocks; this picks the current path's. Rendered on the server too, so crawlers
 * that don't run JavaScript (GPTBot, ClaudeBot) see it in the HTML.
 */
export function AeoJsonLd({ schema }: { schema: Record<string, Record<string, unknown>[]> }) {
  const raw = usePathname() ?? "/";
  const path = raw.length > 1 ? raw.replace(/\/+$/, "") : raw;
  const blocks = schema[path];
  if (!blocks?.length) return null;
  return (
    <>
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: scriptJson(b) }} />
      ))}
    </>
  );
}
