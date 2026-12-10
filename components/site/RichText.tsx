import Link from "next/link";
import { Fragment } from "react";

// Copy lives in plain .ts files; an in-text link is written there as
// [anchor text](/path) and rendered here as a real <Link>.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[2]!} style={{ color: "#0454ff", textDecoration: "underline", textUnderlineOffset: 3 }}>
        {m[1]}
      </Link>,
    );
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}

/** The same copy without link markup, for structured data and meta text. */
export const plainText = (text: string) => text.replace(LINK, "$1");
