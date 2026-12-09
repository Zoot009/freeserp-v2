import type { Metadata } from "next";
import { AiChatLanding, faq } from "@/components/ai-chat/AiChatLanding";
import { demoSettings } from "@/components/ai-chat/config";
import { withSeoMeta } from "@/lib/seoMeta";

// freeserp.com/ai-chat: the organic page (indexed). Its demos read the visitor's homepage.

const PAGE_URL = "https://freeserp.com/ai-chat";
const TITLE = "AI Chatbot for Your Website: Try It Free | FreeSERP";
const DESCRIPTION = "Turn your website into an AI chatbot that answers customers day and night. Enter your website address and try a free demo in minutes, no sign-up.";

export const revalidate = 300;

// The visible FAQ on this page (the organic one reads only the homepage, so fullSite is false).
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq(false).map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const baseMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: "ai chatbot for website, free website chatbot, ai customer support chatbot, chatbot builder, whatsapp chatbot",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "FreeSERP", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export async function generateMetadata() {
  return withSeoMeta("/ai-chat", baseMetadata);
}

export default async function AiChatPage() {
  const { open, categories } = await demoSettings();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <AiChatLanding open={open} categories={categories} />
    </>
  );
}
