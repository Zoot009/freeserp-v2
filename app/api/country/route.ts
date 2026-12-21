import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// The visitor's country. Its own route so the homepage stays prerendered: reading
// headers in the page would make every visit render on the server. Vercel adds it
// to every request as a header; on our own server nothing does, so the browser is
// sent on to the backend's /api/geo (same { country } answer), which places the
// visitor by their own address. With no backend set (locally) the answer is null.
export function GET(req: NextRequest) {
  const country = req.headers.get("x-vercel-ip-country");
  const headers = { "Cache-Control": "private, no-store" };
  if (!country && BACKEND_URL) {
    return NextResponse.redirect(`${BACKEND_URL.replace(/\/+$/, "")}/api/geo`, { status: 307, headers });
  }
  return NextResponse.json({ country }, { headers });
}
