import type { Metadata } from "next";
import { WebsiteChatbotPage, WEBSITE_FAQ } from "@/components/ai-chat/WebsiteChatbotPage";
import { demoSettings } from "@/components/ai-chat/config";
import { plainText } from "@/components/site/RichText";
import { withSeoMeta } from "@/lib/seoMeta";

// freeserp.com/ai-chat: the organic page (indexed). Its demos read the visitor's homepage.
// The ad lander /ai-chat/<code> still renders AiChatLanding.

const PAGE_URL = "https://freeserp.com/ai-chat";
const TITLE = "Free Demo: AI Chatbot for Website FAQs & Prices | FreeSERP";
const DESCRIPTION =
  "Add an AI chatbot to your website that checks prices against your pages and flags missing answers. Try a free homepage demo with a free account and no credit card.";

export const revalidate = 300;

// The $0 offer covers only the homepage demo; the visible breadcrumb is Home › Website AI Chatbot.
const GRAPH_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#demo`,
      name: "FreeSERP Website AI Chatbot Demo",
      url: `${PAGE_URL}#demo`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser",
      offers: { "@type": "Offer", name: "Homepage demo only", price: 0, priceCurrency: "USD", url: `${PAGE_URL}#pricing` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://freeserp.com/" },
        { "@type": "ListItem", position: 2, name: "Website AI Chatbot", item: PAGE_URL },
      ],
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: WEBSITE_FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
  })),
};

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: "ai chatbot for website, chatbot for website, website chatbot, free chatbot for website, add ai chatbot to website, chatbot for wordpress website",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "FreeSERP", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export async function generateMetadata() {
  return withSeoMeta("/ai-chat", baseMetadata);
}

export default async function AiChatPage() {
  const { open } = await demoSettings();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(GRAPH_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <WebsiteChatbotPage open={open} />
    </>
  );
}
