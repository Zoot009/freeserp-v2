import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export default function SerpCheckLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav currentNav="Free SERP Checker" solid />
      <main style={{ background: "#f5f6f8", minHeight: "80vh", padding: "140px 20px 64px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>{children}</div>
      </main>
      <Footer />
    </>
  );
}
