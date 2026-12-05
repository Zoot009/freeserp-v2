import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, hasLocale } from "@/lib/landing/dictionaries";

// Every locale-prefixed marketing-page variant that shares this proxy's
// redirect logic. Add new roots here (and to `config.matcher` below) rather
// than duplicating the function.
const LANDING_ROOTS = ["/free-serp-checker"];

// Ad-market landers: standalone routes under a LANDING_ROOT that are NOT
// locales. They own their copy (app/free-serp-checker/US/content.ts) and must
// be served exactly as requested. They are listed here rather than read from
// `locales` precisely because they are deliberately absent from it — a market
// is not a language. Without this, they fall through to the locale redirect
// below and a US ad click lands on /free-serp-checker/en/US, which 404s.
// Segments are case-sensitive, matching the route folder and the ad URL.
const MARKET_SEGMENTS = ["US", "UK"];

// The browser's FIRST language if we have it, else English. Never a lower-
// ranked one: "pt-BR, pt, es" is a Portuguese speaker, and walking down the
// list handed Brazilian visitors the Spanish page. Same rule as the app's
// lib/locale.ts (separate deployment, so repeated rather than shared).
function getPreferredLocale(request: NextRequest) {
  const first = request.headers.get("accept-language")?.split(",")[0]?.split(";")[0]?.trim().toLowerCase().split("-")[0] ?? "";
  return hasLocale(first) ? first : defaultLocale;
}

// "/free-serp-checker/pt" → the segment is a language we don't have. Replace it
// instead of prefixing in front of it (which 404'd as /free-serp-checker/en/pt).
function isLanguageCode(segment: string) {
  // 2-letter language + optional region/script only: "otp-login"-style slugs
  // must never read as languages ("otp" is one, "-login" parses as a subtag).
  if (!/^[a-z]{2}(-([a-z]{2}|\d{3}|[a-z]{4}))?$/i.test(segment)) return false;
  try {
    const name = new Intl.DisplayNames(["en"], { type: "language" }).of(segment);
    return !!name && name.toLowerCase() !== segment.toLowerCase();
  } catch {
    return false;
  }
}

// Scoped to LANDING_ROOTS (plus the "//" collapse below) — every other route on the site (/, /pricing,
// /blog, /api/contact, ...) is never touched. The `matcher` below is the
// primary, build-time-verifiable guarantee of that; this in-function guard
// is a second, redundant safety net in case the matcher is ever loosened.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // //signup, //pricing → the clean path (301), which then hits next.config redirects.
  if (pathname.includes("//")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/\/{2,}/g, "/");
    return NextResponse.redirect(url, 301);
  }

  const root = LANDING_ROOTS.find(
    (r) => pathname === r || pathname.startsWith(`${r}/`),
  );
  if (!root) return NextResponse.next();

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `${root}/${locale}` || pathname.startsWith(`${root}/${locale}/`),
  );
  if (pathnameHasLocale) return NextResponse.next();

  const isMarketRoute = MARKET_SEGMENTS.some(
    (market) =>
      pathname === `${root}/${market}` || pathname.startsWith(`${root}/${market}/`),
  );
  if (isMarketRoute) return NextResponse.next();

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  const [, segment = "", ...rest] = pathname.slice(root.length).split("/");
  url.pathname = isLanguageCode(segment)
    ? [root, locale, ...rest].join("/")
    : pathname.replace(new RegExp(`^${root}`), `${root}/${locale}`);
  return NextResponse.redirect(url);
}

export const config = {
  // "/(/.*)" = paths starting with "//" only, for the redirect at the top.
  matcher: ["/free-serp-checker", "/free-serp-checker/:path*", "/(/.*)"],
};
