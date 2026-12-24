import type { Metadata } from "next";
import { Suspense } from "react";
import { Archivo, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { UtmCapture } from "@/components/site/UtmCapture";
import { SessionReplay } from "@/components/site/SessionReplay";
import { CookieNotice } from "@/components/site/CookieNotice";
import { GoogleOneTap } from "@/components/site/GoogleOneTap";
import { AeoJsonLd } from "@/components/site/AeoJsonLd";
import { ChristmasEggs } from "@/components/site/Christmas";
import { getAeoPublished } from "@/lib/aeo";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://freeserp.com"),
  title: "FreeSERP — Track Keyword Rankings for Free",
  description:
    "Free SERP checker instantly checks your website's keyword ranking position and graph search engine keyword ranking positions.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data published from the admin (AEO & GEO Optimizer), cached 60s like the published titles.
  const { schema } = await getAeoPublished();
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://freeserp.com/#organization",
                  "name": "FreeSERP",
                  "url": "https://freeserp.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://freeserp.com/logo.png",
                    "width": 512,
                    "height": 512,
                  },
                  "email": "support@freeserp.com",
                  "description":
                    "FreeSERP rank tracking and competitor intelligence for SEOs, marketers, and developers.",
                  "knowsAbout": [
                    "SERP rank tracking",
                    "Keyword research",
                    "Competitor analysis",
                    "AI Overviews",
                    "Generative Engine Optimization",
                    "Answer Engine Optimization",
                  ],
                  "sameAs": [
                    "https://in.linkedin.com/company/zootdigital",
                    "https://www.instagram.com/zootdigitalmarketing/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://freeserp.com/#website",
                  "url": "https://freeserp.com",
                  "name": "FreeSERP",
                  "publisher": { "@id": "https://freeserp.com/#organization" },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate":
                        "https://freeserp.com/serp-checker?keyword={search_term_string}",
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        {/* Google Tag Manager.
            afterInteractive, not the lazyOnload this used to be. That choice
            was paired with a direct gtag.js loader below which carried the
            Google Ads and GA4 conversions promptly while the container idled;
            with gtag.js gone, this container is the only tracking on the page,
            and conversions deferred to browser-idle are conversions missed. */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MN3Q7X5V');`,
          }}
        />
        {/* OpenAI conversion pixel. The snippet stubs window.oaiq into a call
            queue and injects the SDK itself, the same stub-then-load shape as
            the GTM snippet above — so it stays inline and verbatim rather than
            being split into a <Script src> plus a separate init. Same
            afterInteractive reasoning too: attribution deferred to browser-idle
            is attribution missed. Fire conversions with oaiq('event', ...). */}
        <Script
          id="openai-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"7iq3PsaY5c9VB87YLnXeoH",debug:true});`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MN3Q7X5V"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <AeoJsonLd schema={schema} />
        {children}
        {/* First-party UTM/attribution capture (useSearchParams ⇒ Suspense). */}
        <Suspense fallback={null}>
          <UtmCapture />
        </Suspense>
        <SessionReplay />
        <CookieNotice />
        <GoogleOneTap />
        <ChristmasEggs />
      </body>
    </html>
  );
}
