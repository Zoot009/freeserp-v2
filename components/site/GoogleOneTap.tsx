"use client";

import { useEffect, useRef } from "react";
import { BACKEND_URL } from "@/components/site/constants";
import { loadGoogleId } from "@/components/serp-checker/TrackKeyword";
import { useAppUrl } from "@/lib/useAppUrl";
import { useSession } from "@/lib/useSession";
import { getVisitorId } from "@/lib/utm";
import { track } from "@/lib/analytics";

/**
 * Site-wide Google One Tap ("Sign in to freeserp.com with google.com") for
 * signed-out visitors. Same flow as the SERP checker's One Tap: the ID token
 * goes to /api/auth/google, which sets the session cookies, then the app's
 * /signup forwards the signed-in user (?new=1 → the first-sign-up flow).
 * Google itself rate-limits the prompt after a visitor closes it.
 */
const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export function GoogleOneTap() {
  const { authed, ready } = useSession();
  const appUrl = useAppUrl();
  // Latest builder (UTMs resolve after mount) without re-prompting on change.
  const appUrlRef = useRef(appUrl);
  useEffect(() => {
    appUrlRef.current = appUrl;
  }, [appUrl]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !ready || authed) return;
    let cancelled = false;

    void loadGoogleId().then((id) => {
      if (cancelled || !id) return;
      id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        context: "signin",
        itp_support: true,
        use_fedcm_for_prompt: true,
        callback: async ({ credential }: { credential?: string }) => {
          track("site_one_tap_signin");
          const signup = (isNew: boolean) => {
            const url = new URL(appUrlRef.current("/signup"));
            if (isNew) url.searchParams.set("new", "1");
            return url.toString();
          };
          try {
            const res = await fetch(`${BACKEND_URL}/api/auth/google`, {
              method: "POST",
              credentials: "include",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ idToken: credential, visitorId: getVisitorId() || undefined }),
            });
            if (!res.ok) throw new Error(`sign-in failed: ${res.status}`);
            const { isNewUser } = (await res.json()) as { isNewUser?: boolean };
            window.location.href = signup(Boolean(isNewUser));
          } catch {
            window.location.href = signup(false);
          }
        },
      });
      id.prompt();
    });

    return () => {
      cancelled = true;
    };
  }, [ready, authed]);

  return null;
}
