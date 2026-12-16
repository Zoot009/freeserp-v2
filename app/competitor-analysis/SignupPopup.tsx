"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Gauge, Link2, Search, X } from "lucide-react";
import { Cta } from "./Cta";
import { trackLanding } from "@/components/landing/track";

/**
 * The timed signup prompt.
 *
 * A sibling of app/ai-rank-tracker/SignupPopup.tsx — same card, same dismissal,
 * its own session key and its own funnel placement, so the four campaigns never
 * suppress or report over each other.
 *
 * It opens on scroll depth rather than a timer, matching every other campaign
 * page: elapsed time counts a visitor who opened the tab and walked away
 * exactly the same as one who is reading, and an interstitial that lands before
 * the reader has finished the headline is the one they close without reading.
 * Thirty per cent of this page is around the first comparison-layer block, so
 * the ask arrives once the page has shown what it is selling.
 *
 * It shows at most once a session: it is marked seen in sessionStorage the
 * moment it opens, so scrolling on, coming back from the sample report or
 * opening an FAQ never brings it back. While open, Tab stays inside the card;
 * closing it (Escape, the close button or the backdrop) returns focus to where
 * it was. ads.css hides it in print.
 */

/** How far down the page the visitor gets before the offer is worth showing. */
const SCROLL_TRIGGER = 0.3;
// Same value Cta.tsx stamps on signup_cta_click, so every event from this page
// groups together in the admin funnel.
const PAGE = "competitor_analysis";
const SEEN_KEY = "fs_competitor_analysis_popup";

/** The layers of the comparison, in the order the page introduces them. */
const MARKS = [Search, FileText, Gauge, Link2];

export function SignupPopup() {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  // `reason` separates "closed it deliberately" from "pressed escape" from
  // "clicked the backdrop" in the admin funnel — the popup's own dismiss
  // breakdown is the only signal for whether it is helping or just in the way.
  const dismiss = useCallback((reason: string) => {
    setOpen(false);
    trackLanding("signup_popup_dismiss", { reason, page: PAGE });
    returnTo.current?.focus();
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY) === "1") return;
    } catch {
      /* private mode — show it */
    }
    let frame = 0;
    let fired = false;

    const measure = () => {
      frame = 0;
      // The furthest this page can be scrolled. Zero when the content is
      // shorter than the viewport, where there is no 30% to reach and dividing
      // by it would be a NaN that opens the popup instantly.
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable < SCROLL_TRIGGER) return;

      fired = true;
      window.removeEventListener("scroll", onScroll);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* private mode — it may show again next load */
      }
      returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      // Without this the admin sees popup CTA clicks with no impressions behind
      // them, so the popup's conversion rate is unmeasurable.
      trackLanding("signup_popup_view", { page: PAGE });
    };

    // Coalesced into a frame: scroll fires far faster than the page paints, and
    // reading scrollHeight is a layout flush every time.
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    // Measured once up front as well. A back-navigation restores the previous
    // scroll position without ever firing a scroll event, so a visitor
    // returning to the middle of the page would otherwise have to scroll again
    // to reach a depth they had already passed.
    measure();
    if (!fired) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    cardRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return dismiss("escape");
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = [...cardRef.current.querySelectorAll<HTMLElement>("a[href], button")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="cmpa-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cmpa-popup-title"
    >
      <button type="button" className="cmpa-popup-backdrop" aria-label="Close" onClick={() => dismiss("backdrop")} />

      <div className="cmpa-popup-card" ref={cardRef}>
        <button type="button" className="cmpa-popup-x" onClick={() => dismiss("close_button")} aria-label="Close">
          <X className="h-4 w-4" strokeWidth={2.2} />
        </button>

        <div className="cmpa-popup-marks" aria-hidden>
          {MARKS.map((Mark, i) => (
            <span key={i}>
              <Mark className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </span>
          ))}
        </div>

        <h2 id="cmpa-popup-title" className="cmpa-popup-title">
          Why Are They Ranking Above You?
        </h2>

        <p className="cmpa-popup-body">
          Put your page beside the ones beating you and get every gap back as a prioritised
          plan. Competitor analysis is on paid plans — <b>Starter is $9/month</b>, and a run uses 25
          credits.
        </p>

        <Cta placement="timed_popup" label="Compare my page" className="mt-7 w-full" />
      </div>
    </div>
  );
}
