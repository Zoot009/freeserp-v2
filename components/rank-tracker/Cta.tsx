"use client";

import { Reveal } from "@/components/site/Reveal";
import { SparkleIcon } from "@/components/site/icons";
import { COLORS } from "@/components/site/constants";
import { useAppUrl } from "@/lib/useAppUrl";
import type { RankTrackerCopy } from "./copy";

export function Cta({ c }: { c: RankTrackerCopy }) {
  const appUrl = useAppUrl();
  return (
    <section style={{ padding: "100px 0 80px" }}>
      <div
        className="fs-cta-inner"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: 80,
          borderRadius: 24,
          textAlign: "center",
          backgroundImage:
            "url(https://framerusercontent.com/images/uBWoN7hnAElyBXYe18qKfbasI.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#000",
              color: "#fff",
              padding: "9px 18px",
              borderRadius: 100,
              fontSize: 14,
              marginBottom: 24,
              boxShadow: "inset 0 1px 2px rgba(255,255,255,.5)",
            }}
          >
            <SparkleIcon size={18} fill="#fff" />
            {c.cta.badge}
          </div>
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(28px, 4vw, 56px)",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              margin: "0 0 20px",
            }}
          >
            {c.cta.title}
          </h2>
          <p
            style={{
              color: "#fff",
              maxWidth: 560,
              margin: "0 auto 28px",
              fontSize: 18,
              lineHeight: 1.5,
              opacity: 0.92,
            }}
          >
            {c.cta.text}
          </p>
          <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="#check"
              onClick={(e) => {
                // Back to the form with the keyword field focused; entered values stay put.
                e.preventDefault();
                document.getElementById("check")?.scrollIntoView({ behavior: "smooth" });
                document.getElementById("checker-keyword")?.focus({ preventScroll: true });
              }}
              className="fs-btn"
              style={{
                display: "inline-block",
                background: COLORS.blue,
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 100,
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              {c.cta.check}
            </a>
            <a
              href={appUrl(c.signupPath)}
              className="fs-btn"
              style={{
                display: "inline-block",
                background: "rgba(255,255,255,.18)",
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 100,
                textDecoration: "none",
                fontWeight: 600,
                backdropFilter: "blur(8px)",
              }}
            >
              {c.cta.signup}
            </a>
          </div>
          <p style={{ margin: "18px 0 0", fontSize: 14.5 }}>
            <a href={appUrl("/dashboard")} style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 3, opacity: 0.92 }}>
              {c.cta.dashboard}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
