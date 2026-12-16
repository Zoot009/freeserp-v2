"use client";

import { COLORS } from "@/components/site/constants";

/** "Check my website ranking": scrolls to #check and focuses the domain field. Entered values stay; nothing is submitted. */
export function FocusCheckLink() {
  return (
    <a
      href="#check"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("check")?.scrollIntoView({ behavior: "smooth" });
        document.querySelector<HTMLInputElement>("#check form input[type=text]")?.focus({ preventScroll: true });
      }}
      className="fs-btn"
      style={{ display: "inline-block", background: COLORS.blue, color: "#fff", padding: "14px 32px", borderRadius: 100, textDecoration: "none", fontWeight: 600 }}
    >
      Check my website ranking
    </a>
  );
}
