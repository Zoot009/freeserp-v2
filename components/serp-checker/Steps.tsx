"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { COLORS } from "@/components/site/constants";
import { STEPS, type Step } from "./data";

const INTERVAL_MS = 5000;
const TOTAL = String(STEPS.length).padStart(2, "0");

/* ─── inline icons (lucide-react is not a dependency in this project) ─── */
function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}
function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
export function Steps({
  title,
  sub,
  steps = STEPS,
}: {
  title?: string;
  sub?: string;
  /** Translated steps (same screenshots); defaults to the English steps. */
  steps?: Step[];
}) {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  // Bumped on every manual jump so the progress bar restarts even on the same step.
  const [cycle, setCycle] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [cooling, setCooling] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  // Keyboard focus inside the tour stops auto-advance (WCAG 2.2.2).
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-advance is a CSS animation on the progress bar (.fs-tour-progress):
  // when it ends, the next step shows. It used to be a requestAnimationFrame
  // loop calling setState 60 times a second, forever, on screen or not: a full
  // re-render per frame on cheap phones, and thousands of DOM writes in every
  // session replay. Off-screen, hovered or just clicked, the bar is paused.
  // No automatic motion for visitors who asked for reduced motion.
  const reduceMotion = useReducedMotion();
  const running = autoPlay && !reduceMotion && onScreen && !hovered && !cooling && !focused;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Pause auto-advance briefly after any manual interaction.
  const userInteracted = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setCooling(true);
    resumeTimerRef.current = setTimeout(() => {
      setCooling(false);
      resumeTimerRef.current = null;
    }, 4000);
  };

  const goTo = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
    userInteracted();
  };
  const next = () => goTo((active + 1) % steps.length);
  const prev = () => goTo((active - 1 + steps.length) % steps.length);
  const toggleAutoPlay = () => setAutoPlay((p) => !p);

  const step = steps[active];

  const ctrlBtn: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 38,
    height: 38,
    borderRadius: 9,
    cursor: "pointer",
    border: `1px solid ${COLORS.border}`,
    background: "#fff",
    color: COLORS.gray,
  };
  const primaryBtn: CSSProperties = {
    ...ctrlBtn,
    border: "1px solid transparent",
    background: COLORS.blue,
    color: "#fff",
  };

  return (
    <section
      ref={sectionRef}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      id="how-it-works"
      className="fs-steps-section"
      style={{
        position: "relative",
        margin: "24px auto 0",
        padding: "72px 0 100px",
        scrollMarginTop: 80,
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 40px" }}>
        <SectionHead
          title={title ?? "How The Free Rank Tracker Works"}
          sub={sub ?? `From sign-up to a shareable AI-powered SEO plan in ${steps.length} steps. No credit card. No setup time.`}
          titleColor={COLORS.black}
          subColor={COLORS.black}
        />
      </div>

        <Reveal style={{ margin: "24px auto 0", maxWidth: 1360, padding: "0 60px" }}>
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ position: "relative" }}
          >

            {/* ─── browser frame ─── */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${COLORS.border}`,
                background: "#fff",
              }}
            >
              {/* window chrome */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "10px 14px",
                  borderBottom: `1px solid ${COLORS.border}`,
                  background: COLORS.softGray,
                }}
              >
                <div style={{ display: "flex", gap: 6 }}>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: "#d6d8df",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* screenshot — all steps stacked, crossfaded on opacity */}
              <div style={{ position: "relative" }}>
                {steps.map((s, i) => (
                  <div
                    key={s.src}
                    style={{
                      position: i === 0 ? "relative" : "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      opacity: i === active ? 1 : 0,
                      transition: "opacity .45s ease",
                    }}
                  >
                    <Image
                      src={s.src}
                      alt={s.alt}
                      title={s.title}
                      width={s.w}
                      height={s.h}
                      priority={i === 0}
                      sizes="(max-width: 1360px) 100vw, 1240px"
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ─── caption + controls ─── */}
            <div
              className="fs-tour-controls"
              style={{
                position: "relative",
                zIndex: 1,
                marginTop: 24,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div className="fs-tour-caption" style={{ flex: "1 1 320px", minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontFamily: "var(--font-geist-mono)",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: COLORS.blue,
                  }}
                >
                  Step {step.n} of {TOTAL}
                </div>
                <h3
                  style={{
                    margin: "8px 0 0",
                    fontSize: "clamp(20px, 2.4vw, 26px)",
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.25,
                    color: "#0f1018",
                  }}
                >
                  {step.title}
                </h3>
              </div>

              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <button
                  type="button"
                  className="fs-tour-btn"
                  style={ctrlBtn}
                  onClick={toggleAutoPlay}
                  aria-label={autoPlay ? "Pause auto-advance" : "Play auto-advance"}
                >
                  {autoPlay ? <PauseIcon /> : <PlayIcon />}
                </button>
                <button
                  type="button"
                  className="fs-tour-btn"
                  style={ctrlBtn}
                  onClick={prev}
                  aria-label="Previous step"
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  className="fs-tour-btn fs-tour-btn--primary"
                  style={primaryBtn}
                  onClick={next}
                  aria-label="Next step"
                >
                  <ChevronRightIcon />
                </button>
              </div>
            </div>

            {/* ─── step strip ─── */}
            <div
              className="fs-tour-strip"
              role="group"
              aria-label="Steps"
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const i = (active + (e.key === "ArrowRight" ? 1 : -1) + steps.length) % steps.length;
                goTo(i);
                (e.currentTarget.children[i] as HTMLElement | undefined)?.focus();
              }}
              style={{ position: "relative", zIndex: 1, marginTop: 22 }}
            >
              {steps.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.n}
                    type="button"
                    className="fs-tour-chip"
                    onClick={() => goTo(i)}
                    aria-pressed={isActive}
                    aria-label={`Go to step ${s.n}: ${s.label}`}
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: 10,
                      cursor: "pointer",
                      border: `1px solid ${isActive ? "rgba(4,84,255,.4)" : COLORS.border}`,
                      background: isActive ? COLORS.blueBg : "#fff",
                    }}
                  >
                    {isActive && autoPlay && (
                      <span
                        key={`${active}-${cycle}`}
                        className="fs-tour-progress"
                        onAnimationEnd={() => setActive((p) => (p + 1) % steps.length)}
                        style={{
                          animationDuration: `${INTERVAL_MS}ms`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                      />
                    )}
                    <div
                      style={{
                        fontSize: 10,
                        fontFamily: "var(--font-geist-mono)",
                        letterSpacing: "0.14em",
                        color: isActive ? COLORS.blue : COLORS.subtle,
                      }}
                    >
                      {s.n}
                    </div>
                    <div
                      style={{
                        marginTop: 3,
                        fontSize: 12.5,
                        fontWeight: 500,
                        lineHeight: 1.3,
                        color: isActive ? "#0f1018" : COLORS.gray,
                      }}
                    >
                      {s.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Every step stays readable outside the carousel; #step-N anchors match the HowTo markup. */}
        {steps.some((s) => s.text) && (
          <ol className="fs-grid-3" style={{ listStyle: "none", padding: "0 40px", margin: "32px auto 0", maxWidth: 1360 }}>
            {steps.map((s, i) => (
              <li key={s.n} id={`step-${i + 1}`} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, scrollMarginTop: 90 }}>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", color: COLORS.blue }}>{s.n}</span>
                <h3 style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 0", letterSpacing: "-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.55, color: COLORS.gray, margin: "6px 0 0" }}>{s.text}</p>
              </li>
            ))}
          </ol>
        )}
    </section>
  );
}
