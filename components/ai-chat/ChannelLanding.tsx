import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { BadgeCheck, Check, Clock3, Languages, ShieldCheck, UserRound, Wallet, X } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { Tag } from "@/components/site/Tag";
import { COLORS } from "@/components/site/constants";
import { Bubble, DARK, Feature, HERO_BG, StepPill, h2Style, section, whiteCard } from "./AiChatLanding";
import { BrandIcon } from "./brand-icons";
import { CHANNELS, type Channel } from "./channels";
import { demoSettings } from "./config";
import { DemoForm } from "./DemoForm";

// The AI chatbot pages for one messaging channel (WhatsApp, Instagram, Messenger): /ai-chat's look and its demo form,
// with the channel's own copy from channels.ts. Hero with a sample chat → benefits → what it is (with a comparison)
// → use cases → setup steps → notes (optional) → features (dark) → Meta's rules (+ checklist) → industry examples → cost
// → FAQ → related pages → final call.

const SITE = "https://freeserp.com";
const BENEFIT_ICONS = [Clock3, Languages, UserRound, Wallet];
const TINTS = ["linear-gradient(135deg,#10b981,#0ea5e9)", "linear-gradient(135deg,#f59e0b,#ef4444)", "linear-gradient(135deg,#7e5bff,#c084fc)", "linear-gradient(135deg,#0454ff,#6a4bff)"];

/** Other FreeSERP pages for the same reader: the other chatbots, and being found before customers message you. */
const MORE = [
  { href: "/ai-chat", title: "Website AI chatbot", text: "The same assistant as a chat bubble on every page of your website." },
  { href: CHANNELS.whatsapp.path, title: CHANNELS.whatsapp.linkText, text: "Answers customers on your WhatsApp Business number." },
  { href: CHANNELS.instagram.path, title: CHANNELS.instagram.linkText, text: "Answers your Instagram DMs and story replies." },
  { href: CHANNELS.messenger.path, title: CHANNELS.messenger.linkText, text: "Answers your Facebook Page's Messenger chats and ad clicks." },
  { href: "/google-maps-audit", title: "Google Maps audit", text: "Get into the local pack, so nearby customers find you before they message anyone." },
  { href: "/aeo-geo-audit", title: "AEO & GEO audit", text: "See whether ChatGPT, Gemini and Perplexity recommend your business." },
];

/** The other chatbots, linked in the copy under "What is". */
const siblingLinks = (c: Channel) => MORE.slice(0, 4).filter((m) => m.href !== c.path).map((m) => ({ href: m.href, text: m.href === "/ai-chat" ? "website AI chatbot" : m.title }));

const card: React.CSSProperties = { padding: 24, borderRadius: 20, border: `1px solid ${COLORS.border}`, background: "#fff", height: "100%" };
const h3Style: React.CSSProperties = { margin: 0, fontSize: 19, fontWeight: 600, letterSpacing: "-0.3px" };
const pStyle: React.CSSProperties = { margin: "8px 0 0", color: COLORS.gray, fontSize: 15.5, lineHeight: 1.55 };
const grid = (min: number): React.CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`, gap: 16, marginTop: 48 });

export function channelMetadata(c: Channel): Metadata {
  const url = SITE + c.path;
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title: c.title, description: c.description, url, siteName: "FreeSERP", type: "website" },
    twitter: { card: "summary_large_image", title: c.title, description: c.description },
  };
}

/** Rules and costs: soft cards with a check, and an optional link. */
function InfoCards({ items }: { items: Channel["rules"]["items"] }) {
  return (
    <div style={grid(320)}>
      {items.map((r, i) => (
        <Reveal key={r.title} delay={(i % 3) * 0.06} style={{ height: "100%" }}>
          <div style={{ ...card, background: COLORS.softGray, border: "none" }}>
            <h3 style={{ ...h3Style, display: "flex", gap: 10, alignItems: "flex-start" }}>
              <BadgeCheck size={22} color={COLORS.blue} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} /> {r.title}
            </h3>
            <p style={pStyle}>
              {r.text}
              {r.link && <> <Link href={r.link.href} style={{ color: COLORS.blue, fontWeight: 600 }}>{r.link.text} →</Link></>}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** The channel's app, drawn: a phone with the business's chat in the app's own colours. */
function ChatPhone({ c }: { c: Channel }) {
  const p = c.phone;
  return (
    <figure aria-label={`An example ${c.linkText.replace(/ AI chatbot$/, "")} conversation with a business's AI chatbot`}
      style={{ margin: 0, position: "relative", width: "min(320px, 78vw)", aspectRatio: "9 / 16", borderRadius: 44, padding: 10, background: "#0b0b12",
        boxShadow: "0 40px 90px rgba(4,40,140,.45), inset 0 0 0 2px rgba(255,255,255,.08)" }}>
      <div style={{ height: "100%", borderRadius: 34, overflow: "hidden", background: p.bg, display: "flex", flexDirection: "column" }}>
        <div style={{ background: p.bar, color: p.barText, padding: "46px 16px 12px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(0,0,0,.08)" }}>
          <span aria-hidden="true" style={{ width: 36, height: 36, flexShrink: 0, borderRadius: 99, background: COLORS.blue, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>Y</span>
          <div style={{ lineHeight: 1.25, minWidth: 0 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>Your Business</p>
            <p style={{ margin: 0, fontSize: 12, opacity: 0.7 }}>{p.status}</p>
          </div>
          <span style={{ marginLeft: "auto", display: "flex" }}><BrandIcon brand={c.brand} size={22} color={p.barText === "#fff" ? "#fff" : undefined} /></span>
        </div>
        <div style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 8 }}>
          {p.chat.map(([from, text], i) => {
            const mine = from === "visitor";
            return (
              <p key={i} className="fs-chat-in"
                style={{ margin: 0, animationDelay: `${0.4 + i * 0.8}s`, alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "84%", padding: "8px 12px", fontSize: 13.5, lineHeight: 1.4,
                  borderRadius: 16, background: mine ? p.mine : p.theirs, color: mine ? p.mineText : "#111", boxShadow: "0 1px 1px rgba(0,0,0,.06)" }}>
                {text}
              </p>
            );
          })}
        </div>
      </div>
      <span aria-hidden="true" style={{ position: "absolute", top: 18, left: "50%", transform: "translateX(-50%)", width: 84, height: 22, borderRadius: 99, background: "#0b0b12" }} />
    </figure>
  );
}

/** The whole page, with its FAQPage structured data built from the same visible FAQ. */
export async function ChannelPage({ c }: { c: Channel }) {
  const { open } = await demoSettings();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const url = SITE + c.path;
  const schemas = [
    faqSchema,
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `FreeSERP ${c.linkText}`,
      description: c.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      // Only the demo has a public price; going live is quoted by our team, so it isn't an Offer here.
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free demo: build and test it from your website, with no sign-up and no card." },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "AI chatbots", item: `${SITE}/ai-chat` },
        { "@type": "ListItem", position: 3, name: c.linkText, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: c.steps.h2,
      step: c.steps.items.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
    },
  ];
  const ours = c.whatIs.cols[c.whatIs.cols.length - 1]; // the columns run the others, then ours; ours is shown first
  const others = c.whatIs.cols.slice(0, -1);
  const siblings = siblingLinks(c);

  return (
    <>
      {schemas.map((s) => <script key={s["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <Nav />

      {/* Hero: the promise, the form, and the chatbot in the channel's app. */}
      <header className="fs-serp-hero"
        style={{ minHeight: "100vh", display: "flex", alignItems: "center", backgroundImage: `url(${HERO_BG})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
        <div className="fs-serp-hero-inner" style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "130px 40px 80px", position: "relative", zIndex: 1 }}>
          <div className="fs-row" style={{ display: "flex", gap: 56, alignItems: "center" }}>
            <div id="start" style={{ flex: "1 1 56%", minWidth: 0, scrollMarginTop: 90 }}>
              <Reveal>
                <Tag text={c.tag} light />
                <h1 style={{ color: "#fff", fontSize: "clamp(38px, 5.2vw, 72px)", fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1.04, margin: "20px 0 0" }}>{c.h1}</h1>
                <p style={{ color: "#fff", maxWidth: 580, margin: "22px 0 32px", fontSize: 18, lineHeight: 1.55, opacity: 0.96, textShadow: "0 1px 14px rgba(0,30,120,.35)" }}>{c.intro}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div style={{ maxWidth: 640 }}>
                  <DemoForm open={open} />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15} style={{ flex: "0 1 40%", minWidth: 0, display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                <ChatPhone c={c} />
                <div className="fs-ai-float" style={{ ...whiteCard, position: "absolute", left: -90, top: "22%", padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: COLORS.black }}>
                  <Clock3 size={18} color={COLORS.blue} aria-hidden="true" /> Answers in seconds
                </div>
                <div className="fs-ai-float" style={{ ...whiteCard, position: "absolute", right: -70, bottom: "18%", padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: COLORS.black }}>
                  <ShieldCheck size={18} color={COLORS.green} aria-hidden="true" /> From your website
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Why people pick it, at a glance. */}
      <section className="fs-section" style={{ ...section, paddingTop: 72 }}>
        <div style={{ ...grid(240), marginTop: 0 }}>
          {c.benefits.map((b, i) => {
            const I = BENEFIT_ICONS[i];
            return (
              <Reveal key={b.title} delay={i * 0.06} style={{ height: "100%" }}>
                <div className="fs-card" style={{ ...card, display: "flex", gap: 14, alignItems: "flex-start", padding: 20 }}>
                  <span style={{ width: 48, height: 48, flexShrink: 0, borderRadius: 14, background: COLORS.blue, display: "grid", placeItems: "center" }}><I size={22} color="#fff" aria-hidden="true" /></span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 17, letterSpacing: "-0.3px" }}>{b.title}</p>
                    <p style={{ margin: "4px 0 0", color: COLORS.gray, fontSize: 15, lineHeight: 1.5 }}>{b.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* What it is, and how it compares with the bots people already know. */}
      <section id="what-is" className="fs-section" style={section}>
        <Reveal style={{ maxWidth: 820, margin: "0 auto" }}>
          <Tag text="The Basics" />
          <h2 style={h2Style}>{c.whatIs.h2}</h2>
          {c.whatIs.body.map((p) => <p key={p.slice(0, 40)} style={{ ...pStyle, fontSize: 17.5, margin: "16px 0 0", color: "#3d3d45" }}>{p}</p>)}
          <p style={{ ...pStyle, fontSize: 17.5, margin: "16px 0 0", color: "#3d3d45" }}>
            Trained once, the same assistant also works as your{" "}
            {siblings.map((m, i) => (
              <Fragment key={m.href}>
                {i === 0 ? "" : i === siblings.length - 1 ? " and " : ", "}
                <Link href={m.href} style={{ color: COLORS.blue, fontWeight: 600 }}>{m.text}</Link>
              </Fragment>
            ))}
            .
          </p>
        </Reveal>
        <Reveal style={{ maxWidth: 1000, margin: "56px auto 0" }}>
          <h3 style={{ ...h3Style, fontSize: 24, textAlign: "center" }}>{c.whatIs.compareH3}</h3>
          <div style={{ overflowX: "auto", marginTop: 24, border: `1px solid ${COLORS.border}`, borderRadius: 20 }}>
            <table style={{ width: "100%", minWidth: 320 * c.whatIs.cols.length, borderCollapse: "collapse", fontSize: 15.5, textAlign: "left" }}>
              <thead>
                <tr style={{ background: COLORS.softGray }}>
                  <th scope="col" style={{ padding: "16px 20px" }}><span className="sr-only">Compared on</span></th>
                  {/* Ours first: on a phone the table scrolls sideways, and this is the column that has to be seen. */}
                  <th scope="col" style={{ padding: "16px 20px", fontWeight: 600, color: COLORS.blue }}>{ours}</th>
                  {others.map((o) => <th key={o} scope="col" style={{ padding: "16px 20px", fontWeight: 600, color: COLORS.gray }}>{o}</th>)}
                </tr>
              </thead>
              <tbody>
                {c.whatIs.rows.map(([label, ...cells]) => (
                  <tr key={label} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                    <th scope="row" style={{ padding: "14px 20px", fontWeight: 600 }}>{label}</th>
                    <td style={{ padding: "14px 20px" }}>
                      <span style={{ display: "flex", gap: 8, alignItems: "flex-start" }}><Check size={17} color={COLORS.green} aria-hidden="true" style={{ flexShrink: 0, marginTop: 3 }} />{cells[cells.length - 1]}</span>
                    </td>
                    {cells.slice(0, -1).map((them, j) => (
                      <td key={j} style={{ padding: "14px 20px", color: COLORS.gray }}>
                        <span style={{ display: "flex", gap: 8, alignItems: "flex-start" }}><X size={17} color={COLORS.red} aria-hidden="true" style={{ flexShrink: 0, marginTop: 3 }} />{them}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* What it does. */}
      <section id="use-cases" className="fs-section" style={section}>
        <SectionHead tag="Use Cases" title={c.useCases.h2} sub={c.useCases.sub} />
        <div style={grid(320)}>
          {c.useCases.items.map((u, i) => (
            <Reveal key={u.title} delay={(i % 3) * 0.06} style={{ height: "100%" }}>
              <div className="fs-card" style={card}>
                <span style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.blueBg, display: "grid", placeItems: "center" }}><u.icon size={21} color={COLORS.blue} aria-hidden="true" /></span>
                <h3 style={{ ...h3Style, marginTop: 16 }}>{u.title}</h3>
                <p style={pStyle}>{u.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Setup, in three steps. */}
      <section id="how-it-works" className="fs-section" style={section}>
        <SectionHead tag="How It Works" title={c.steps.h2} sub={c.steps.sub} />
        <Reveal>
          <ol style={{ listStyle: "none", margin: "48px 0 0", borderRadius: 28, padding: "36px 28px", background: `linear-gradient(180deg, ${COLORS.blueBg}, #f6f8ff)`, border: `1px solid ${COLORS.border}`,
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 28 }}>
            {c.steps.items.map((s, i) => (
              <li key={s.title}>
                <StepPill n={i + 1} title={s.title} />
                <p style={{ ...pStyle, ...whiteCard, boxShadow: "0 10px 28px rgba(10,20,80,.08)", marginTop: 18, padding: 18, color: "#3d3d45" }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Notes: short answers to what searchers ask next (is it free, is it Meta AI). */}
      {c.notes?.map((n) => (
        <section key={n.h2} className="fs-section" style={section}>
          <Reveal style={{ maxWidth: 820, margin: "0 auto" }}>
            <h2 style={h2Style}>{n.h2}</h2>
            {n.body.map((p) => <p key={p.slice(0, 40)} style={{ ...pStyle, fontSize: 17.5, margin: "16px 0 0", color: "#3d3d45" }}>{p}</p>)}
            {n.cta && <a href="#start" className="fs-cta-btn fs-ai-link" style={{ background: COLORS.blue, color: "#fff", marginTop: 28 }}>Build my chatbot →</a>}
          </Reveal>
        </section>
      ))}

      {/* Key features, on dark. */}
      <section id="features" style={{ width: "100%", background: DARK, marginTop: 100, scrollMarginTop: 60 }}>
        <div className="fs-section" style={{ ...section, padding: "100px 40px" }}>
          <Reveal style={{ maxWidth: 760, textAlign: "center", margin: "0 auto" }}>
            <Tag text="Key Features" light />
            <h2 style={{ ...h2Style, color: "#fff", fontSize: "clamp(28px, 4vw, 56px)", margin: "20px 0 12px" }}>{c.features.h2}</h2>
            <p style={{ color: "#a3a3b5", fontSize: 18, lineHeight: 1.5, margin: 0 }}>{c.features.sub}</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: 20, marginTop: 56 }}>
            {c.features.items.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.06} style={{ height: "100%" }}>
                <Feature title={f.title} text={f.text} tint={TINTS[i % TINTS.length]}>
                  <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 10 }}>
                    {f.chat.map(([from, text], j) => <Bubble key={j} from={from}>{text}</Bubble>)}
                    {f.badge && (
                      <span style={{ ...whiteCard, alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px", fontSize: 13, fontWeight: 600, color: COLORS.green, borderRadius: 999 }}>
                        <ShieldCheck size={15} aria-hidden="true" /> {f.badge}
                      </span>
                    )}
                  </div>
                </Feature>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meta's rules for the channel. */}
      <section id="rules" className="fs-section" style={section}>
        <SectionHead tag="Good To Know" title={c.rules.h2} sub={c.rules.sub} />
        <InfoCards items={c.rules.items} />
        {c.rules.checklist && (
          <Reveal style={{ maxWidth: 820, margin: "56px auto 0" }}>
            <h3 style={{ ...h3Style, fontSize: 24 }}>{c.rules.checklist.h3}</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "grid", gap: 12 }}>
              {c.rules.checklist.items.map((t) => (
                <li key={t} style={{ ...pStyle, margin: 0, display: "flex", gap: 10, alignItems: "flex-start", color: "#3d3d45" }}>
                  <Check size={18} color={COLORS.green} aria-hidden="true" style={{ flexShrink: 0, marginTop: 3 }} />{t}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </section>

      {/* Examples by industry. */}
      <section id="examples" className="fs-section" style={section}>
        <SectionHead tag="Examples" title={c.industries.h2} sub={c.industries.sub} />
        <div style={grid(320)}>
          {c.industries.items.map((x, i) => (
            <Reveal key={x.name} delay={(i % 3) * 0.06} style={{ height: "100%" }}>
              <div className="fs-card" style={card}>
                <h3 style={h3Style}>{x.name}</h3>
                <div style={{ marginTop: 16, padding: 14, borderRadius: 14, background: COLORS.softGray, display: "flex", flexDirection: "column", gap: 10 }}>
                  <Bubble from="visitor">{x.q}</Bubble>
                  <Bubble from="agent">{x.a}</Bubble>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What it costs. */}
      <section id="cost" className="fs-section" style={section}>
        <SectionHead tag="Pricing" title={c.cost.h2} sub={c.cost.sub} />
        <InfoCards items={c.cost.items} />
      </section>

      {/* FAQ, in the site's two-column layout. */}
      <section id="faq" className="fs-section" style={{ ...section, padding: "100px 40px 0" }}>
        <div className="fs-row fs-faq-layout" style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
          <div className="fs-faq-sidebar" style={{ flex: "0 0 33%", minWidth: 0 }}>
            <Reveal>
              <Tag text="Common Questions" />
              <h2 style={{ ...h2Style, margin: "20px 0 16px" }}>Frequently asked questions</h2>
              <p style={{ color: COLORS.gray, fontSize: 16, lineHeight: 1.5 }}>
                Still stuck? Email support@freeserp.com or <Link href="/contact" style={{ color: COLORS.blue, fontWeight: 600 }}>talk to our team</Link>.
              </p>
            </Reveal>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            {c.faq.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.03}>
                <div style={{ padding: "16px 0 24px", borderBottom: `1px solid ${COLORS.border}` }}>
                  <h3 style={{ fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px", margin: 0 }}>{f.q}</h3>
                  <p style={{ margin: "12px 0 0", color: COLORS.gray, fontSize: 16, lineHeight: 1.55, maxWidth: 720 }}>{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related pages. */}
      <section className="fs-section" style={section}>
        <Reveal>
          <h2 style={{ ...h2Style, fontSize: "clamp(26px, 3vw, 38px)", textAlign: "center" }}>More from FreeSERP for growing businesses</h2>
        </Reveal>
        <div style={{ ...grid(280), marginTop: 32 }}>
          {MORE.filter((m) => m.href !== c.path).map((m) => (
            <Link key={m.href} href={m.href} className="fs-card fs-ai-link" style={{ ...card, display: "block", textDecoration: "none", color: COLORS.black }}>
              <span style={{ ...h3Style, display: "block" }}>{m.title} →</span>
              <span style={{ ...pStyle, display: "block" }}>{m.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Final call. */}
      <section style={{ width: "100%", maxWidth: 1280, margin: "0 auto", padding: "100px 40px" }}>
        <Reveal>
          <div className="fs-cta-inner" style={{ background: `linear-gradient(135deg, ${COLORS.blue}, #2f6bff 55%, ${COLORS.purple})`, borderRadius: 28, padding: "80px 40px", textAlign: "center", color: "#fff" }}>
            <Tag text="Free Demo" light />
            <h2 style={{ ...h2Style, fontSize: "clamp(28px, 4vw, 56px)", margin: "20px auto 14px", maxWidth: 760 }}>{c.final.h2}</h2>
            <p style={{ fontSize: 18, opacity: 0.9, margin: "0 auto 32px", maxWidth: 560 }}>{c.final.sub}</p>
            <a href="#start" className="fs-cta-btn fs-ai-link" style={{ background: "#fff", color: COLORS.blue }}>Build my chatbot →</a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
