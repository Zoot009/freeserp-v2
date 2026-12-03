"use client"

import { useCallback, useEffect, useState } from "react"
import { appUrlWithUtm } from "@/components/site/constants"
import { readPersistedUtm, readUtm, type Utm } from "@/lib/utm"
import { getSessionId } from "@/lib/analytics"

/**
 * Returns a builder that turns an app path (e.g. "/signup") into an absolute app
 * URL carrying the visitor's campaign UTMs, so the campaign survives the marketing
 * → app origin hop and lands on the auth-page URL where the app records it.
 *
 * UTMs come from the current query string first, falling back to the UTMs persisted
 * for this session (set by UtmCapture on the tagged entry) — so a CTA clicked
 * several pages deep still carries the campaign.
 *
 * Resolved in an effect from window.location, NOT useSearchParams: the UTMs live in
 * the URL and sessionStorage (both client-only), and this keeps every page that
 * renders a CTA (Nav is global) free of the useSearchParams Suspense/dynamic-render
 * requirement. The href is a real attribute updated after hydration, so it works
 * with middle-click / open-in-new-tab; it just resolves to the campaign-less app
 * URL for the first paint before the effect runs.
 */
export function useAppUrl(): (path: string) => string {
  const [utm, setUtm] = useState<Utm>({})

  useEffect(() => {
    const fromUrl = readUtm(new URLSearchParams(window.location.search))
    setUtm(Object.keys(fromUrl).length ? fromUrl : readPersistedUtm())
  }, [])

  // The session id rides along (?fs_sid=) so the app tab continues this
  // visit's session instead of starting a new one (app: lib/analytics getSessionId).
  const [sid, setSid] = useState("")
  useEffect(() => setSid(getSessionId()), [])

  return useCallback((path: string) => {
    const url = appUrlWithUtm(path, utm)
    return sid ? `${url}${url.includes("?") ? "&" : "?"}fs_sid=${encodeURIComponent(sid)}` : url
  }, [utm, sid])
}
