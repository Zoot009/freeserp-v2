import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/data";
import { withSeoMeta } from "@/lib/seoMeta";

const baseMetadata: Metadata = {
  title: TERMS.metaTitle,
  description: TERMS.metaDescription,
  alternates: { canonical: "https://freeserp.com/terms" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TERMS.metaTitle,
    description: TERMS.metaDescription,
    url: "https://freeserp.com/terms",
    siteName: "FreeSERP",
    type: "website",
  },
};

export async function generateMetadata() {
  return withSeoMeta("/terms", baseMetadata);
}

export default function TermsPage() {
  return <LegalPage doc={TERMS} />;
}
