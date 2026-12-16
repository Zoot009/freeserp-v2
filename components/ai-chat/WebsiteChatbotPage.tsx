import { CalendarCheck, Check, Globe, Languages, LifeBuoy, MessageCircleQuestion, ShieldCheck, Upload, Wallet, Home, X } from "lucide-react";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/SectionHead";
import { Tag } from "@/components/site/Tag";
import { RichText } from "@/components/site/RichText";
import { COLORS } from "@/components/site/constants";
import { BrandIcon } from "./brand-icons";
import { CHANNELS } from "./channels";
import { DemoForm } from "./DemoForm";
import { SampleHotelChat } from "./SampleHotelChat";
import { Bubble, DARK, Feature, HERO_BG, StepPill, h2Style, section, whiteCard } from "./AiChatLanding";
import { FocusDemoButton } from "./FocusDemoButton";

// freeserp.com/ai-chat, redlined 15 Dec 2026 (US English). The ad lander /ai-chat/<code> keeps AiChatLanding.
// Hero (form + sample chat) → benefits → how it learns → features → install → examples → compare → pricing → FAQ → final call.

export const DEMO_INPUT = "demo-url";

const BENEFITS = [
  { icon: Home, title: "Free homepage demo", text: "Enter your homepage URL. No sign-up or credit card." },
  { icon: Wallet, title: "Checks published prices", text: "Quotes a price only when it finds it on your pages." },
  { icon: Languages, title: "Replies in your language", text: "Answers in the language each visitor writes in." },
  { icon: LifeBuoy, title: "Shows how to contact you", text: "When it can’t find an answer, it says so and points to your team." },
];

/** The visible FAQ; app/ai-chat/page.tsx builds FAQPage from the same list. */
export const WEBSITE_FAQ = [
  { q: "Can I create a chatbot for free?", a: "Yes. Enter your website address to [build a free AI chatbot demo](#demo) from your homepage. You don’t need an account or a credit card." },
  { q: "How much of my website does it read?", a: "The demo reads your homepage. For a live chatbot, choose the public pages, documents and FAQs you want it to use." },
  { q: "How long does the demo take?", a: "Usually 5–15 minutes. Save your private link to return later, or [try the sample chat](#sample) while you wait." },
  { q: "What if an answer is missing?", a: "FreeSERP uses the content you provide. If it can’t confirm an answer, it says so and directs the visitor to your team." },
  { q: "How do I add a chatbot to my website?", a: "After live setup, add your widget code once and test it on a published page. See [the steps for WordPress, Wix, Shopify, Webflow and custom sites](#install)." },
  { q: "What if my website can’t be read?", a: "Check that your homepage is public. FreeSERP skips private pages and respects crawling restrictions. [Contact support](/contact) if the demo can’t read enough content." },
  { q: "What happens to my demo data?", a: "Your homepage provides the content for your demo. Keep your preview link private. See our [privacy policy](/privacy) for how we handle your data." },
  { q: "How much does it cost to go live?", a: "The homepage demo costs $0. [Contact our team](/contact) for pricing and usage limits before installing the chatbot on your website. See [what’s free](#pricing)." },
  { q: "Can I integrate ChatGPT into my website?", a: "You can build a chat experience with [OpenAI’s API](https://platform.openai.com/docs/overview). With FreeSERP, you can instead test your website content and install a supplied widget without building your own integration." },
  { q: "Can I use a chatbot on WordPress?", a: "Yes, if your site allows scripts. Paste the supplied widget into a site-wide footer using a compatible code manager. See [the WordPress steps](#install)." },
  { q: "Can it book appointments?", a: "With booking enabled, the chatbot offers available times and asks for the details needed to confirm a booking." },
  { q: "Can it reply in another language?", a: "Yes. For example, a visitor can ask in Spanish and get a reply in Spanish using the same business information." },
];

const INSTALL_STEPS = [
  { n: "01", title: "Test the demo", text: "Enter your homepage URL. Check a known price, a booking question and a question your site cannot answer." },
  { n: "02", title: "Get your embed code", text: "Contact FreeSERP to agree on the live setup and pricing. Get the widget snippet for your own chatbot." },
  { n: "03", title: "Publish and test", text: "Add the snippet once using the steps below. Open the published site in a private window and test on mobile too." },
];

const PLATFORMS = [
  { name: "Add a chatbot to your WordPress website", text: "On a site that allows plugins, install and activate WPCode or use an existing script manager. Open Header & Footer, paste your snippet into Footer and save. Clear the cache and check a public page.", ref: { text: "WPCode on WordPress.org", href: "https://wordpress.org/plugins/insert-headers-and-footers/" } },
  { name: "Wix", text: "On a published site with a connected domain, open Settings → Custom Code → Add Custom Code. Paste and name the snippet, select the intended pages and Body – end, then apply. Check the live domain.", ref: { text: "Wix custom code help", href: "https://support.wix.com/en/article/embedding-custom-code-on-your-site" } },
  { name: "Shopify", text: "Duplicate the theme first. In Online Store → Themes, open the copy’s menu → Edit code. In layout/theme.liquid, add the snippet before </body>. Save, preview the storefront and publish the tested copy.", ref: { text: "Shopify theme code help", href: "https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/edit-theme-code" } },
  { name: "Webflow", text: "Open Site settings → Custom code. Paste the snippet in Footer code, save and publish to the target domain. Test the published page. Confirm that your plan and permissions support custom code.", ref: { text: "Webflow custom code help", href: "https://help.webflow.com/hc/en-us/articles/33961357265299" } },
  { name: "Custom HTML", text: "Place your snippet once before </body> in the shared layout. Deploy to staging, then production. Verify that internal navigation never creates a second widget." },
];

const EXAMPLES = [
  { title: "Hotel", text: "A guest checks a $149 room rate. The bot links to the rate page and offers to ask about discounts." },
  { title: "Salon", text: "A visitor asks for a Saturday cut. The bot shows local openings and confirms the chosen slot." },
  { title: "Online store", text: "A shopper asks in Spanish about Sunday delivery. The bot replies in Spanish and links to the policy." },
];

const COMPARE = {
  head: ["", "FreeSERP website chatbot", "Basic scripted chatbot", "Staffed live chat"],
  rows: [
    ["Answer source", "Your selected pages and FAQs", "Prewritten flows", "An agent checks your records"],
    ["Price questions", "Checks a rate against a source before quoting it", "Uses a saved amount unless connected to pricing data", "An agent looks up the rate"],
    ["Missing answers", "Flags the gap and offers a contact route", "Uses a fallback message or a configured branch", "An agent can investigate"],
    ["Appointments", "Shows slots when booking is connected", "Uses a link or a configured booking flow", "An agent checks availability"],
    ["Try it first", "Free homepage demo", "Depends on the provider", "Depends on staff availability"],
  ],
};

const th: React.CSSProperties = { textAlign: "left", padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#fff", background: "#13213f" };
const td: React.CSSProperties = { padding: "14px 16px", fontSize: 14.5, lineHeight: 1.5, color: COLORS.gray, verticalAlign: "top", borderTop: `1px solid ${COLORS.border}` };
const blueLink: React.CSSProperties = { color: COLORS.blue, fontWeight: 600 };

export function WebsiteChatbotPage({ open }: { open: boolean }) {
  return (
    <>
      <Nav />

      {/* Hero: breadcrumb, promise, the URL form and the instant sample chat. */}
      <header className="fs-serp-hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", backgroundImage: `url(${HERO_BG})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
        <div className="fs-serp-hero-inner" style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "130px 40px 80px", position: "relative", zIndex: 1 }}>
          <div className="fs-row" style={{ display: "flex", gap: 48, alignItems: "center" }}>
            <div id="demo" style={{ flex: "1 1 56%", minWidth: 0, scrollMarginTop: 90 }}>
              <Reveal>
                <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: "#fff", opacity: 0.9, marginBottom: 14 }}>
                  <Link href="/" style={{ color: "#fff" }}>Home</Link> <span aria-hidden>›</span> <span aria-current="page">Website AI Chatbot</span>
                </nav>
                <Tag text="Free demo • No sign-up" light />
                <h1 style={{ color: "#fff", fontSize: "clamp(34px, 4.6vw, 64px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05, margin: "20px 0 0" }}>
                  An AI chatbot for your website that checks prices against your pages
                </h1>
                <p style={{ color: "#fff", maxWidth: 580, margin: "22px 0 28px", fontSize: 18, lineHeight: 1.55, opacity: 0.96, textShadow: "0 1px 14px rgba(0,30,120,.35)" }}>
                  FreeSERP uses your website to answer questions about services, prices and bookings. When it can’t find an answer, it says so and points visitors to your team.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div style={{ maxWidth: 640 }}>
                  <DemoForm
                    open={open}
                    copy={{
                      label: "Your website URL",
                      button: "Build my free demo",
                      inputId: DEMO_INPUT,
                      note: (
                        <>
                          Homepage only • Usually 5–15 minutes • No credit card · <a href="#pricing" style={blueLink}>What’s free?</a> ·{" "}
                          <a href="#sample" style={blueLink}>Try a sample chat</a>
                        </>
                      ),
                    }}
                  />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15} style={{ flex: "0 1 40%", minWidth: 0, display: "flex", justifyContent: "center", width: "100%" }}>
              <SampleHotelChat />
            </Reveal>
          </div>
        </div>
      </header>

      {/* Benefits. */}
      <section className="fs-section" style={{ ...section, paddingTop: 72 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} style={{ height: "100%" }}>
              <div className="fs-card" style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: 20, borderRadius: 20, border: `1px solid ${COLORS.border}`, background: "#fff", height: "100%" }}>
                <span style={{ width: 48, height: 48, flexShrink: 0, borderRadius: 14, background: COLORS.blue, display: "grid", placeItems: "center" }}><b.icon size={22} color="#fff" aria-hidden="true" /></span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 17, letterSpacing: "-0.3px" }}>{b.title}</p>
                  <p style={{ margin: "4px 0 0", color: COLORS.gray, fontSize: 15, lineHeight: 1.5 }}>{b.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it learns. */}
      <section id="how-it-works" className="fs-section" style={section}>
        <SectionHead tag="How It Works" title="How your AI chatbot learns from your website" sub="Start with your homepage. For a live chatbot, choose the pages and FAQs your customers need." />
        <Reveal>
          <div style={{ marginTop: 48, borderRadius: 28, padding: "36px 28px", background: `linear-gradient(180deg, ${COLORS.blueBg}, #f6f8ff)`, border: `1px solid ${COLORS.border}` }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
              <div>
                <StepPill n={1} title="Enter your website address" />
                <div style={{ ...whiteCard, marginTop: 20, padding: 18 }}>
                  <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "11px 12px", fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
                    <Globe size={16} color={COLORS.subtle} aria-hidden="true" /> yourbusiness.com
                  </div>
                  <div style={{ marginTop: 10, background: COLORS.blue, color: "#fff", borderRadius: 10, padding: "11px 12px", fontSize: 15, fontWeight: 600, textAlign: "center" }}>Build my free demo</div>
                </div>
              </div>
              <div>
                <StepPill n={2} title="FreeSERP reads your homepage" />
                <div style={{ ...whiteCard, marginTop: 20, padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                  {["Homepage text", "Services and prices on the homepage", "Opening hours and contact details"].map((label) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, background: COLORS.softGray, fontSize: 15 }}>
                      <Home size={16} color={COLORS.blue} aria-hidden="true" /> {label}
                      <Check size={18} color={COLORS.green} aria-hidden="true" style={{ marginLeft: "auto" }} />
                    </div>
                  ))}
                  <p style={{ margin: 0, fontSize: 13, color: COLORS.subtle }}>Product pages, policies and uploads come with the live setup.</p>
                </div>
              </div>
              <div>
                <StepPill n={3} title="Test the answers" />
                <div style={{ ...whiteCard, marginTop: 20, padding: 18, background: COLORS.softGray, display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ alignSelf: "flex-start", fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: COLORS.green }}>Sample</span>
                  <Bubble from="visitor">Do you deliver on Sundays?</Bubble>
                  <Bubble from="agent">Yes, from 9 AM to 9 PM. Delivery is free on orders over $50.</Bubble>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Features, on dark. */}
      <section id="features" style={{ width: "100%", background: DARK, marginTop: 100, scrollMarginTop: 60 }}>
        <div className="fs-section" style={{ ...section, padding: "100px 40px" }}>
          <Reveal style={{ maxWidth: 760, textAlign: "center", margin: "0 auto" }}>
            <Tag text="Key Features" light />
            <h2 style={{ ...h2Style, color: "#fff", fontSize: "clamp(28px, 4vw, 56px)", margin: "20px 0 12px" }}>What can an AI chatbot do on your website?</h2>
            <p style={{ color: "#a3a3b5", fontSize: 18, lineHeight: 1.5, margin: 0 }}>Answer price questions, help visitors book a time and connect them with your team.</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: 20, marginTop: 56 }}>
            <Reveal style={{ height: "100%" }}>
              <Feature title="Add the chat widget to your site" text="One snippet adds it to WordPress, Wix, Shopify, Webflow or your own site." tint="linear-gradient(135deg,#0454ff,#6a4bff)">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    {(["wordpress", "wix", "shopify", "webflow"] as const).map((b) => (
                      <span key={b} style={{ ...whiteCard, width: 52, height: 52, display: "grid", placeItems: "center", borderRadius: 14 }}><BrandIcon brand={b} size={28} /></span>
                    ))}
                  </div>
                  <a href="#install" style={{ ...whiteCard, padding: "10px 16px", color: COLORS.blue, fontWeight: 600, fontSize: 15 }}>See the installation steps →</a>
                </div>
              </Feature>
            </Reveal>
            <Reveal delay={0.06} style={{ height: "100%" }}>
              <Feature title="Your own knowledge base" text="In the live setup, choose the pages, documents and FAQs it may answer from." tint="linear-gradient(135deg,#ff4f8b,#ff8a5b)">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", gap: 14 }}>
                    {([["Upload document", Upload], ["Add FAQ", MessageCircleQuestion]] as const).map(([label, I]) => (
                      <div key={label} style={{ ...whiteCard, width: 140, padding: "20px 14px", textAlign: "center" }}>
                        <I size={30} color={COLORS.black} aria-hidden="true" />
                        <p style={{ margin: "10px 0 0", fontWeight: 600, fontSize: 15, color: COLORS.black }}>{label}</p>
                      </div>
                    ))}
                  </div>
                  <a href="#install" style={{ ...whiteCard, padding: "10px 16px", color: COLORS.blue, fontWeight: 600, fontSize: 15 }}>How live setup works →</a>
                </div>
              </Feature>
            </Reveal>
            <Reveal style={{ height: "100%" }}>
              <Feature title="Checks prices against your website" text="A price is quoted only when it appears on your pages. Unpublished discounts are not invented." tint="linear-gradient(135deg,#10b981,#0ea5e9)">
                <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 10 }}>
                  <Bubble from="visitor">How much is the deluxe room?</Bubble>
                  <Bubble from="agent">
                    The deluxe room is $149 a night, including breakfast.
                    <span style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6, fontSize: 12, color: COLORS.blue }}><ShieldCheck size={12} aria-hidden="true" /> Source: sample hotel rates page</span>
                  </Bubble>
                  <Bubble from="visitor">Can I get 20% off?</Bubble>
                  <Bubble from="agent">I couldn’t find a discount on the rates page. Want me to ask the front desk?</Bubble>
                </div>
              </Feature>
            </Reveal>
            <Reveal delay={0.06} style={{ height: "100%" }}>
              <Feature title="Books appointments" text="With booking connected, it offers open slots in your time zone and confirms the one the visitor picks." tint="linear-gradient(135deg,#7e5bff,#c084fc)">
                <div style={{ ...whiteCard, width: "100%", maxWidth: 340, padding: 18 }}>
                  <p style={{ margin: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontWeight: 600, color: COLORS.black, display: "flex", alignItems: "center", gap: 8 }}><CalendarCheck size={18} color={COLORS.purple} aria-hidden="true" /> Saturday · ET</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.subtle, textTransform: "uppercase", letterSpacing: ".06em" }}>Simulated</span>
                  </p>
                  <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                    {["11:00 AM", "2:00 PM", "4:00 PM"].map((t) => (
                      <span key={t} style={{ padding: "8px 12px", borderRadius: 10, fontSize: 14, fontWeight: 600, border: `1px solid ${t === "2:00 PM" ? COLORS.purple : COLORS.border}`,
                        background: t === "2:00 PM" ? "#f1ecff" : "#fff", color: t === "2:00 PM" ? COLORS.purple : t === "4:00 PM" ? COLORS.subtle : COLORS.black, textDecoration: t === "4:00 PM" ? "line-through" : "none" }}>{t}</span>
                    ))}
                  </div>
                  <p style={{ margin: "12px 0 0", fontSize: 13.5, color: COLORS.gray, display: "flex", alignItems: "center", gap: 6 }}><X size={15} aria-hidden="true" /> 4:00 PM ET was just taken — pick another time.</p>
                  <p style={{ margin: "6px 0 0", fontSize: 14, color: COLORS.green, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}><Check size={16} aria-hidden="true" /> Booked: Saturday, 2:00 PM ET</p>
                </div>
              </Feature>
            </Reveal>
            <Reveal style={{ height: "100%" }}>
              <Feature title="Replies in your visitor’s language" text="Visitors write in English, Spanish or another language: it answers in theirs, automatically." tint="linear-gradient(135deg,#f59e0b,#ef4444)">
                <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 10 }}>
                  <Bubble from="visitor">Are you open on Sunday?</Bubble>
                  <Bubble from="agent">Yes, from 10 AM to 6 PM.</Bubble>
                  <Bubble from="visitor">¿Abren el domingo?</Bubble>
                  <Bubble from="agent">Sí, de 10:00 a 18:00.</Bubble>
                </div>
              </Feature>
            </Reveal>
            <Reveal delay={0.06} style={{ height: "100%" }}>
              <Feature title="On WhatsApp, Instagram and Messenger" text="The same agent can answer where your customers already are, not just on your website." tint="linear-gradient(135deg,#0ea5e9,#22c55e)">
                <div style={{ display: "flex", gap: 14, alignItems: "stretch", flexWrap: "wrap", justifyContent: "center" }}>
                  {(["whatsapp", "instagram", "messenger"] as const).map((b) => (
                    <Link key={b} href={CHANNELS[b].path} className="fs-ai-link"
                      style={{ ...whiteCard, width: 104, padding: "14px 8px", borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: COLORS.black, fontSize: 13.5, fontWeight: 600, textAlign: "center" }}>
                      <BrandIcon brand={b} size={38} />
                      {CHANNELS[b].linkText}
                    </Link>
                  ))}
                </div>
              </Feature>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Installation (#install). */}
      <section id="install" className="fs-section" style={section}>
        <SectionHead title="How to add an AI chatbot to your website" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 36 }}>
          {INSTALL_STEPS.map((s) => (
            <div key={s.n} style={{ background: COLORS.blueBg, borderRadius: 16, padding: 22 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", color: COLORS.blue }}>STEP {s.n}</span>
              <h3 style={{ fontSize: 19, fontWeight: 600, margin: "6px 0 0" }}>{s.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: COLORS.gray, margin: "8px 0 0" }}>{s.text}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, borderTop: `1px solid ${COLORS.border}` }}>
          {PLATFORMS.map((p) => (
            <details key={p.name} style={{ borderBottom: `1px solid ${COLORS.border}`, padding: "16px 0" }}>
              <summary style={{ cursor: "pointer" }}>
                <h3 style={{ display: "inline", fontSize: 17, fontWeight: 600 }}>{p.name}</h3>
              </summary>
              <p style={{ margin: "10px 0 0", fontSize: 15.5, lineHeight: 1.6, color: COLORS.gray }}>
                {p.text}
                {p.ref && (
                  <>
                    {" "}
                    <a href={p.ref.href} rel="noopener" target="_blank" style={blueLink}>{p.ref.text}</a>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Illustrative examples (#examples). */}
      <section id="examples" className="fs-section" style={section}>
        <SectionHead title="How businesses use a website chatbot" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 36 }}>
          {EXAMPLES.map((e) => (
            <div key={e.title} style={{ background: COLORS.blueBg, borderRadius: 16, padding: 22 }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: COLORS.blue }}>ILLUSTRATIVE EXAMPLE</span>
              <h3 style={{ fontSize: 20, fontWeight: 600, margin: "6px 0 0" }}>{e.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: COLORS.gray, margin: "8px 0 0" }}>{e.text}</p>
            </div>
          ))}
        </div>
        <p style={{ margin: "20px 0 0", textAlign: "center", fontSize: 15 }}>
          Customers message you on WhatsApp too? <Link href="/whatsapp-ai-chatbot" style={blueLink}>Try the WhatsApp AI chatbot</Link>
        </p>
      </section>

      {/* Comparison (#compare). */}
      <section id="compare" className="fs-section" style={section}>
        <SectionHead
          title="Which chatbot is best for your website?"
          sub="Choose a scripted chatbot for a fixed sequence of questions. Choose a website-trained chatbot when people ask about details scattered across your pages. Live chat works well when a person needs to make a judgment."
        />
        <div style={{ overflowX: "auto", marginTop: 36, border: `1px solid ${COLORS.border}`, borderRadius: 16 }}>
          <table style={{ width: "100%", minWidth: 720, borderCollapse: "collapse" }}>
            <thead>
              <tr>{COMPARE.head.map((h, i) => <th key={i} scope="col" style={th}>{h || <span className="sr-only">Question</span>}</th>)}</tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row" style={{ ...td, fontWeight: 600, color: COLORS.black }}>{label}</th>
                  {cells.map((c, i) => <td key={i} style={td}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing (#pricing): the free demo and the live service, kept apart. */}
      <section id="pricing" className="fs-section" style={section}>
        <SectionHead title="What’s free, and what does a live website chatbot cost?" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginTop: 36 }}>
          <div style={{ background: COLORS.blueBg, borderRadius: 18, padding: 26 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", color: COLORS.blue }}>$0 DEMO</span>
            <h3 style={{ fontSize: 22, fontWeight: 600, margin: "6px 0 0" }}>Try your homepage for free</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: COLORS.gray, margin: "10px 0 18px" }}>
              Enter your URL to test answers from your homepage. No account or credit card required. Your preview is usually ready in 5–15 minutes.
            </p>
            <FocusDemoButton inputId={`${DEMO_INPUT}-website`} label="Build my free demo" />
          </div>
          <div style={{ background: "#e6f6ef", borderRadius: 18, padding: 26 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", color: COLORS.green }}>LIVE WEBSITE / REQUEST PRICING</span>
            <h3 style={{ fontSize: 22, fontWeight: 600, margin: "6px 0 0" }}>Put the chatbot on your site</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: COLORS.gray, margin: "10px 0 18px" }}>
              Tell us which pages, features and channels you need. We’ll explain setup, usage limits and costs before you install the widget.
            </p>
            <Link href="/contact" className="fs-btn" style={{ display: "inline-block", background: COLORS.green, color: "#fff", padding: "12px 24px", borderRadius: 100, fontWeight: 600, textDecoration: "none" }}>
              Request website chatbot pricing
            </Link>
            <p style={{ margin: "12px 0 0", fontSize: 13.5, color: COLORS.gray }}>
              Setup problem? Email <a href="mailto:support@freeserp.com" style={blueLink}>support@freeserp.com</a>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ. */}
      <section id="faq" className="fs-section" style={{ ...section, padding: "100px 40px 80px" }}>
        <div className="fs-row fs-faq-layout" style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
          <div className="fs-faq-sidebar" style={{ flex: "0 0 33%", minWidth: 0 }}>
            <Reveal>
              <Tag text="Common Questions" />
              <h2 style={{ ...h2Style, margin: "20px 0 16px" }}>Website chatbot FAQs</h2>
              <p style={{ color: COLORS.gray, fontSize: 16, lineHeight: 1.5 }}>
                Still stuck? Email <a href="mailto:support@freeserp.com" style={blueLink}>support@freeserp.com</a>.
              </p>
            </Reveal>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            {WEBSITE_FAQ.map((f, i) => (
              <details key={f.q} open={i === 0} style={{ padding: "16px 0 24px", borderBottom: `1px solid ${COLORS.border}` }}>
                <summary style={{ cursor: "pointer" }}>
                  <h3 style={{ display: "inline", fontSize: 20, fontWeight: 500, letterSpacing: "-0.4px", margin: 0 }}>{f.q}</h3>
                </summary>
                <p style={{ margin: "12px 0 0", color: COLORS.gray, fontSize: 16, lineHeight: 1.55, maxWidth: 720 }}>
                  <RichText text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call. */}
      <section style={{ width: "100%", maxWidth: 1280, margin: "0 auto", padding: "0 40px 100px" }}>
        <Reveal>
          <div className="fs-cta-inner" style={{ background: `linear-gradient(135deg, ${COLORS.blue}, #2f6bff 55%, ${COLORS.purple})`, borderRadius: 28, padding: "80px 40px", textAlign: "center", color: "#fff" }}>
            <Tag text="Free Demo" light />
            <h2 style={{ ...h2Style, fontSize: "clamp(28px, 4vw, 56px)", margin: "20px auto 14px", maxWidth: 760 }}>Try an AI chatbot trained on your homepage</h2>
            <p style={{ fontSize: 18, opacity: 0.9, margin: "0 auto 32px", maxWidth: 560 }}>See how it answers questions using your homepage. No sign-up or credit card.</p>
            <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <FocusDemoButton inputId={`${DEMO_INPUT}-website`} label="Build my free demo" light />
              <a href="#sample" className="fs-cta-btn fs-ai-link" style={{ background: "rgba(255,255,255,.18)", color: "#fff" }}>Try a sample chat</a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
