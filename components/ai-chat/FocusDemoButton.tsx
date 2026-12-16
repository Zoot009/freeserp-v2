"use client";

import { COLORS } from "@/components/site/constants";
import { track } from "@/lib/analytics";

/** "Build my free demo": scrolls to the form (#target) and focuses the URL field. Starts nothing; entered text stays. */
export function FocusDemoButton({ inputId, label, light = false, target = "demo" }: { inputId: string; label: string; light?: boolean; target?: string }) {
  return (
    <a
      href={`#${target}`}
      onClick={(e) => {
        e.preventDefault();
        track("ai_chat_demo_cta_click", { page: window.location.pathname });
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
        document.getElementById(inputId)?.focus({ preventScroll: true });
      }}
      className="fs-cta-btn fs-ai-link"
      style={light ? { background: "#fff", color: COLORS.blue } : { background: COLORS.blue, color: "#fff" }}
    >
      {label}
    </a>
  );
}
