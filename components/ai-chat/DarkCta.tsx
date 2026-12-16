import { SparkleIcon } from "@/components/site/icons";

/** The final-CTA card from the SERP checker (components/serp-checker/Cta.tsx), reused on the chatbot pages. */
export const DARK_CTA_CARD: React.CSSProperties = {
  borderRadius: 24,
  padding: "80px 40px",
  textAlign: "center",
  color: "#fff",
  backgroundImage: "url(https://framerusercontent.com/images/uBWoN7hnAElyBXYe18qKfbasI.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

/** Secondary button on the dark card, as on the SERP checker. */
export const DARK_CTA_SECONDARY: React.CSSProperties = {
  background: "rgba(255,255,255,.18)",
  color: "#fff",
  backdropFilter: "blur(8px)",
};

/** The black pill above the heading. */
export function DarkPill({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: "#000",
        color: "#fff",
        padding: "9px 18px",
        borderRadius: 100,
        fontSize: 14,
        boxShadow: "inset 0 1px 2px rgba(255,255,255,.5)",
      }}
    >
      <SparkleIcon size={18} fill="#fff" />
      {text}
    </div>
  );
}
