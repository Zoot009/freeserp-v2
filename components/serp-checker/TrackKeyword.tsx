"use client";

import { useCallback, useEffect } from "react";
import { BACKEND_URL, COLORS } from "@/components/site/constants";
import { GoogleLogo } from "@/components/site/icons";
import { useAppUrl } from "@/lib/useAppUrl";
import { getVisitorId } from "@/lib/utm";
import { pushDataLayer } from "@/lib/gtm";
import { track } from "@/lib/analytics";
import { savePendingDomain, savePendingKeyword } from "@/lib/landing/pendingDomain";

/**
 * "Track this keyword free", directly under a checker result, plus Google One
 * Tap. Either way the domain and keyword travel to the app (the fs_pending_*
 * cookies, and the signup URL for browsers that drop them), where the projects
 * page makes them the visitor's first project and starts tracking the keyword.
 *
 * One Tap signs the visitor in right here: its ID token goes to the API, which
 * sets the session cookies the app uses, and the visitor goes on to the app's
 * /signup, which forwards a signed-in user (with ?new=1 → the role page that
 * follows a first sign-up). Without NEXT_PUBLIC_GOOGLE_CLIENT_ID, or when
 * Google does not show the prompt, the button still leads to sign-up.
 */

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
const GSI_SRC = "https://accounts.google.com/gsi/client";

type GoogleId = {
  initialize(options: Record<string, unknown>): void;
  prompt(): void;
  cancel(): void;
};
type Device = "desktop" | "mobile";

export function loadGoogleId(): Promise<GoogleId | null> {
  const w = window as unknown as { google?: { accounts?: { id?: GoogleId } } };
  if (w.google?.accounts?.id) return Promise.resolve(w.google.accounts.id);
  return new Promise((resolve) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GSI_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => resolve(w.google?.accounts?.id ?? null), { once: true });
    script.addEventListener("error", () => resolve(null), { once: true });
  });
}

export function TrackKeyword({
  domain,
  keyword,
  country,
  device,
  label,
  note,
}: {
  domain: string;
  keyword: string;
  country: string;
  device: Device;
  /** Button text; defaults to "Track this keyword free →". */
  label?: string;
  /** Line under the button; defaults to the One Tap note. */
  note?: string;
}) {
  const appUrl = useAppUrl();

  const signupHref = useCallback(
    (isNewUser = false) => {
      const url = new URL(appUrl("/signup"));
      url.searchParams.set("domain", domain);
      url.searchParams.set("keyword", keyword);
      url.searchParams.set("country", country);
      url.searchParams.set("device", device);
      if (isNewUser) url.searchParams.set("new", "1");
      return url.toString();
    },
    [appUrl, domain, keyword, country, device],
  );

  const remember = useCallback(() => {
    savePendingDomain(domain);
    savePendingKeyword({ keyword, location: country, device });
  }, [domain, keyword, country, device]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;
    let googleId: GoogleId | null = null;

    void loadGoogleId().then((id) => {
      if (cancelled || !id) return;
      googleId = id;
      id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        context: "signup",
        itp_support: true,
        use_fedcm_for_prompt: true,
        callback: async ({ credential }: { credential?: string }) => {
          remember();
          track("serp_one_tap_signin", { keyword, country, device });
          try {
            const res = await fetch(`${BACKEND_URL}/api/auth/google`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ idToken: credential, visitorId: getVisitorId() || undefined }),
            });
            if (!res.ok) throw new Error(`sign-in failed: ${res.status}`);
            const { isNewUser } = (await res.json()) as { isNewUser?: boolean };
            window.location.href = signupHref(Boolean(isNewUser));
          } catch {
            // Not signed in after all; the sign-up page still has the domain and keyword.
            window.location.href = signupHref();
          }
        },
      });
      id.prompt();
    });

    return () => {
      cancelled = true;
      googleId?.cancel();
    };
  }, [remember, signupHref, keyword, country, device]);

  return (
    <div style={{ margin: "0 0 16px" }}>
      <a
        href={signupHref()}
        onClick={() => {
          remember();
          pushDataLayer({ event: "cta_click" });
          track("serp_track_keyword_click", { keyword, country, device });
        }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: COLORS.blue,
          color: "#fff",
          padding: "11px 20px",
          borderRadius: 12,
          fontSize: 15,
          fontWeight: 600,
          textDecoration: "none",
          boxShadow: "0 8px 22px rgba(4,84,255,.25)",
        }}
      >
        {label ?? "Track this keyword free →"}
      </a>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: COLORS.subtle, display: "flex", gap: 6, alignItems: "center" }}>
        {note ?? (
          <>
            <GoogleLogo size={14} /> One tap with Google — we&apos;ll set up {domain} and start tracking it daily.
          </>
        )}
      </p>
    </div>
  );
}
