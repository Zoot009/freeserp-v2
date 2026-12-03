"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ALL_LOCATIONS } from "@/components/site/locations";
import { getVisitorCountry } from "@/lib/landing/geo";

const SUPPORTED = new Set(ALL_LOCATIONS.map((l) => l.code));

/**
 * The visitor's country: our backend's lookup first (lib/landing/geo), else
 * this site's own edge header (/api/country, Vercel's IP country), so neither
 * one being down leaves every visitor on the default.
 */
async function detectVisitorCountry(): Promise<string | null> {
  const fromBackend = await getVisitorCountry();
  if (fromBackend) return fromBackend;
  try {
    const res = await fetch("/api/country");
    if (res.ok) return ((await res.json()) as { country?: string | null }).country ?? null;
  } catch {
    /* unresolved: keep the default */
  }
  return null;
}

/**
 * A country picker's value, preselected to where the visitor is browsing from.
 * Starts on `fallback` (shown until the lookup answers, and kept when it can't
 * place them or we don't track their country), and never overrides a country
 * the visitor already chose: call `pick` from the select's onChange.
 */
export function useVisitorCountry(fallback: string): [string, (code: string) => void] {
  const [country, setCountry] = useState(fallback);
  const picked = useRef(false);

  useEffect(() => {
    let live = true;
    void detectVisitorCountry().then((found) => {
      const code = found?.toLowerCase();
      if (live && code && SUPPORTED.has(code) && !picked.current) setCountry(code);
    });
    return () => {
      live = false;
    };
  }, []);

  const pick = useCallback((code: string) => {
    picked.current = true;
    setCountry(code);
  }, []);

  return [country, pick];
}
