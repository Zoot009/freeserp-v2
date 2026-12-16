import { CalendarCheck, Clock3, Languages, Megaphone, MessageCircle, MessageCircleQuestion, Package, Users, Wallet } from "lucide-react";
import type { Brand } from "./brand-icons";

// The copy of the channel landing pages (/whatsapp-ai-chatbot, /instagram-ai-chatbot, /facebook-ai-chatbot), rendered
// by ChannelLanding. Product claims stay within what /ai-chat promises; Meta's rules are as Meta publishes them.

type Icon = typeof Clock3;
type Line = ["visitor" | "agent", string];
type Item = { title: string; text: string };
type LinkedItem = Item & { link?: { href: string; text: string } };

export type Channel = {
  path: string;
  brand: Brand;
  /** "WhatsApp AI chatbot": link text elsewhere on the site. */
  linkText: string;
  title: string;
  description: string;
  keywords: string[];
  tag: string;
  h1: string;
  intro: string;
  /** The hero's phone: the app's colours and a sample chat. */
  phone: { bar: string; barText: string; bg: string; mine: string; mineText: string; theirs: string; status: string; chat: Line[] };
  benefits: Item[]; // four, in the order of ChannelLanding's icons
  /** cols: the alternatives, then ours last. Each row: its label, then one cell per column. */
  whatIs: { h2: string; body: string[]; compareH3: string; compareIntro?: string; compareNote?: string; cols: string[]; rows: string[][] };
  useCases: { h2: string; sub: string; items: (Item & { icon: Icon })[] };
  steps: { h2: string; sub: string; items: Item[]; jump?: { href: string; text: string } };
  /** Short answers shown after the steps; cta adds the "Build my chatbot" button. */
  notes?: { h2: string; body: string[]; cta?: boolean; id?: string }[];
  features: { h2: string; sub: string; items: (Item & { chat: Line[]; badge?: string })[] };
  rules: { h2: string; sub: string; items: LinkedItem[]; checklist?: { h3: string; items: string[] } };
  industries: { h2: string; sub: string; items: { name: string; q: string; a: string }[] };
  cost: { h2: string; sub: string; items: LinkedItem[] };
  faq: { q: string; a: string }[];
  final: { h2: string; sub: string };

  // ── Redlined pages (15 Dec 2026). Set `redlined` once a channel's annotations are applied: it turns on the
  // visible Home › page breadcrumb (and a matching two-item BreadcrumbList), neutral comparison cells without
  // ticks and crosses, expandable FAQ answers, inline [text](/link) markup in copy, and the two-action blocks.
  // The optional sections below render only when present.
  redlined?: boolean;
  /** Hero form wording and the links under it. */
  form?: { button: string; note: string; links: { href: string; text: string }[] };
  /** The two labels floating beside the phone. */
  floats?: [string, string];
  /** A label on the hero phone, e.g. "Sample conversation". */
  phoneLabel?: string;
  /** Replaces the "Trained once, the same assistant also works as…" sentence. */
  siblingsText?: string;
  /** Benefit links, by benefit index. */
  benefitLinks?: Record<number, { href: string; text: string }>;
  /** After the use cases: what to leave to a person. */
  handover?: { h2: string; body: string[]; fallback?: string };
  /** After the features: what it connects to. */
  integrations?: { h2: string; head: string[]; rows: string[][] };
  featuresLink?: { href: string; text: string };
  /** Cost section: anchor id, a short answer above the rows, and a table instead of cards. */
  pricing?: { id: string; answer: string; head: string[]; rows: string[][]; cta?: { href: string; text: string } };
  /** The second action beside "Build my free demo" (defaults to SETUP_CALL). */
  secondary?: { href: string; text: string };
  /** Anchor id of the setup steps section (defaults to "how-it-works"). */
  stepsId?: string;
  /** A dated, sourced comparison with other products, after the simple comparison. */
  vendorCompare?: { h2: string; intro: string; head: string[]; rows: string[][]; sources: { text: string; href: string }[]; reviewed: string };
  schemaName?: string;
  /** Emit WebPage + SoftwareApplication (#app, no live $0 offer) + BreadcrumbList as one graph. */
  schemaGraph?: boolean;
  /** A dated rules table shown with the rule cards. */
  rulesTable?: { head: string[]; rows: string[][]; note: string; sources: { text: string; href: string }[] };
};

/** A request for a setup call: the general contact form until calendar booking is tested. */
export const SETUP_CALL = { href: "/contact", text: "Request a setup call" };
export const META_PRICING = "https://developers.facebook.com/docs/whatsapp/pricing";

const whatsapp: Channel = {
  path: "/whatsapp-ai-chatbot",
  brand: "whatsapp",
  linkText: "WhatsApp AI chatbot",
  title: "WhatsApp AI Chatbot – Free Demo, No Sign-Up | FreeSERP",
  description:
    "Build a free WhatsApp AI chatbot demo from your homepage. Test price questions and handover without signing up. See setup steps and costs for going live.",
  keywords: [
    "whatsapp ai chatbot", "whatsapp chatbot", "whatsapp bot", "chatbot for whatsapp", "whatsapp business bot",
    "whatsapp bot examples", "whatsapp ai agent", "whatsapp bot free", "whatsapp chatbot pricing", "meta ai chatbot for whatsapp",
  ],
  tag: "WhatsApp AI chatbot",
  h1: "WhatsApp AI chatbot for your business",
  intro:
    "Answer questions using your own business information. FreeSERP checks prices against your published rates and asks your team for help when details are missing. Try a free homepage demo before connecting your number.",
  redlined: true,
  schemaName: "FreeSERP WhatsApp AI Chatbot",
  form: {
    button: "Build my free demo",
    note: "Free homepage demo • No sign-up or card • Usually ready in 5–15 minutes",
    links: [
      { href: "#pricing", text: "See WhatsApp pricing" },
      SETUP_CALL,
      { href: "#free", text: "What’s free" },
      { href: "#how-it-works", text: "Setup steps" },
    ],
  },
  floats: ["Answers common questions", "From your website"],
  phoneLabel: "Sample conversation",
  phone: {
    bar: "#008069", barText: "#fff", bg: "#efeae2", mine: "#d9fdd3", mineText: "#111b21", theirs: "#fff", status: "online",
    chat: [
      ["visitor", "How much is the two-year warranty?"],
      ["agent", "The two-year plan is $49 for phones under $800 (from our warranty page)."],
      ["visitor", "Can I get 15% off?"],
      ["agent", "I can’t confirm that discount. Would you like me to ask the team?"],
    ],
  },
  benefits: [
    { title: "Answers common questions", text: "Opening hours, delivery areas and policies, answered from your own information." },
    { title: "Replies in supported languages", text: "It answers in the customer’s language, such as English or Spanish." },
    { title: "Connects customers with your team", text: "When it can’t confirm an answer, it offers a person." },
    { title: "Free to test without an account", text: "Build a homepage demo with no sign-up and no card." },
  ],
  benefitLinks: { 3: { href: "#free", text: "What’s free?" } },
  whatIs: {
    h2: "What is a WhatsApp AI chatbot?",
    body: [
      "A WhatsApp AI chatbot is software that answers messages sent to a business on WhatsApp. FreeSERP uses your approved website content, FAQs and documents to answer routine questions and direct exceptions to your team.",
      "Customers keep messaging your business number. The assistant answers from the sources you approve, and when a question needs judgment or the answer isn’t there, it hands the chat to the person you name. That’s different from personal Meta AI, which answers people’s general questions and doesn’t speak for your business.",
    ],
    compareH3: "WhatsApp Business app, rule-based bot or AI chatbot?",
    cols: ["WhatsApp Business app", "Rule-based bot", "FreeSERP AI chatbot"],
    rows: [
      ["Who replies?", "Staff, saved replies and available app automations.", "A predefined menu or a trigger starts a flow.", "AI uses approved sources and can involve your team."],
      ["Price updates", "Update the catalog or business information.", "Update rules or connect a data source.", "Refresh the source and verify the current offer."],
      ["Human help", "A team member answers directly.", "Handover depends on the flow.", "Set an owner and test the transfer."],
      ["Cost to start", "Core app is free. Optional features may vary.", "Provider and setup costs vary.", "Free web demo. [Live pricing](#pricing) is separate."],
      ["Best fit", "Teams handling chats directly.", "Predictable, fixed tasks.", "Varied questions about your own business."],
    ],
  },
  siblingsText:
    "FreeSERP also offers a [website AI chatbot](/ai-chat), an [Instagram AI chatbot](/instagram-ai-chatbot) and a [Facebook AI chatbot](/facebook-ai-chatbot). Each channel is connected and quoted separately.",
  useCases: {
    h2: "What can a WhatsApp business bot do?",
    sub: "Answer routine questions, check prices and help customers reach the right person.",
    items: [
      { icon: Wallet, title: "Checks your published prices", text: "It quotes a price only when it matches your published rates, and never turns an unlisted discount into a quote." },
      { icon: MessageCircleQuestion, title: "Answers common questions", text: "Opening hours, delivery areas, return policy and payment options, answered from your approved information." },
      { icon: CalendarCheck, title: "Requests an appointment", text: "Without a connected calendar, it collects the request for your team to approve. With one, it books only once the calendar confirms the slot." },
      { icon: Users, title: "Connects customers with your team", text: "When automation stalls, it offers a person in the same chat and passes the question on." },
      { icon: Clock3, title: "Covers nights and weekends", text: "Automatic replies answer routine questions after hours. Anything that needs a person waits for your team’s response hours, and the reply says so." },
      { icon: Languages, title: "Replies in supported languages", text: "A customer asks “¿Hacen entregas los domingos?” and gets the answer in Spanish; the same works in English and the other languages you test." },
    ],
  },
  handover: {
    h2: "What should a WhatsApp chatbot leave to a person?",
    body: [
      "For refunds, complaints, unusual orders or decisions that need judgment, ask for a person. The assistant can collect a short description and route it to the team. Avoid sharing passwords, payment credentials or sensitive records in the chat.",
    ],
    fallback: "“I couldn’t verify that from our information. Would you like me to send your question to the team?” A transfer is confirmed only after it succeeds.",
  },
  steps: {
    h2: "How to create a WhatsApp AI chatbot",
    sub: "Test a website demo first. We’ll help you check eligibility and connect your business number.",
    items: [
      { title: "Build your homepage demo", text: "Enter your website address. The preview uses your homepage and usually takes 5–15 minutes. Save the private link to return." },
      { title: "Test real questions", text: "Try a listed price, an unavailable discount and a request for a person. Note missing answers and prepare the right policies or FAQs." },
      { title: "Connect your number", text: "[Request a setup call](/contact). Confirm the number, plan and handover route. Connect through the WhatsApp Business Platform, test and approve launch. See the [pre-launch checklist](#checklist)." },
    ],
  },
  notes: [
    {
      id: "free",
      h2: "Can you create a WhatsApp AI chatbot for free?",
      body: [
        "Yes. Enter your website address to build a free demo from your homepage. No sign-up or credit card is required. It usually takes 5–15 minutes. Test it with questions about your business and save your private link.",
        "Connecting the bot to a WhatsApp number is a separate step with its own quote. See [how much a WhatsApp chatbot costs](#pricing).",
      ],
      cta: true,
    },
    {
      h2: "Is Meta AI on WhatsApp the same as a business chatbot?",
      body: [
        "No. People can ask Meta AI general questions in WhatsApp. That is different from sending your business a message about an order or a service.",
        "Meta also offers Business AI inside the WhatsApp Business app in some markets. Availability and features depend on the account. See [Meta’s Business AI announcement for India](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/).",
        "FreeSERP uses your approved business information to answer questions sent to your connected number. You can test answers against your homepage before deciding whether to connect WhatsApp.",
      ],
    },
  ],
  features: {
    h2: "How your WhatsApp AI agent answers customers",
    sub: "It checks prices against your published rates. When a price or detail is missing, it says so and offers your team.",
    items: [
      { title: "Checks prices against your published rates", text: "A price is quoted only when the source and the current amount match. An unlisted discount is never confirmed.", badge: "Example conversation",
        chat: [["visitor", "How much is the two-year warranty?"], ["agent", "The two-year plan is $49 for phones under $800."], ["visitor", "Can I get 15% off?"], ["agent", "I can’t confirm that discount. Would you like me to ask the team?"]] },
      { title: "Replies in their language", text: "English, Spanish and the other languages you test: it answers in the one the customer writes in.", badge: "Example conversation",
        chat: [["visitor", "Do you deliver on Sundays?"], ["agent", "Yes, from 9 AM to 5 PM."], ["visitor", "¿Hacen entregas los domingos?"], ["agent", "Sí, de 9 a. m. a 5 p. m."]] },
      { title: "Books the appointment", text: "With a connected calendar, it confirms only after the calendar accepts the slot, and offers alternatives on a conflict.", badge: "Example conversation",
        chat: [["visitor", "Can I get my screen fixed on Thursday, Jan 8?"], ["agent", "Thursday, Jan 8 (ET): 11 AM and 2 PM are open. 5 PM is taken."], ["visitor", "2 PM"], ["agent", "Confirmed by the calendar: Thursday, Jan 8, 2:00 PM ET."]] },
      { title: "Knows when to hand over", text: "Complaints and special requests go to your team, with a visible way to talk to a person.", badge: "Example conversation",
        chat: [["visitor", "My order arrived damaged."], ["agent", "I’m sorry about that. Would you like to talk to a person? I’ll pass your message to the team."]] },
    ],
  },
  featuresLink: { href: "#start", text: "Test it on your homepage, free →" },
  integrations: {
    h2: "What can your WhatsApp chatbot connect to?",
    head: ["Capability", "What to expect"],
    rows: [
      ["Knowledge sources", "The demo uses your homepage. Approved live sources may include pages, documents and FAQs. If two current sources disagree, it withholds the amount and asks staff."],
      ["Calendar", "Whether a slot can be confirmed or only requested depends on the connection agreed at setup."],
      ["Team inbox and CRM", "Only working connections are set up, and the assigned teammate receives the conversation."],
      ["Voice notes and images", "Supported formats are confirmed at setup. When a file can’t be read, the customer is asked to type the question or ask for a person."],
    ],
  },
  rules: {
    h2: "WhatsApp Business rules and prerequisites",
    sub: "What you need before an AI chatbot can answer on WhatsApp, and the rules Meta sets for it.",
    items: [
      { title: "The WhatsApp Business Platform (API)", text: "FreeSERP connects your business number through the WhatsApp Business Platform (API), Meta’s service for businesses, which is separate from the free app. You need a Meta business account and an eligible number.", link: { href: "https://business.whatsapp.com/policy", text: "WhatsApp Business Messaging Policy" } },
      { title: "The 24-hour customer service window", text: "Each customer message opens or refreshes a 24-hour service window. Outside it, use only approved templates for permitted outreach. A customer can ask for a person during automated replies." },
      { title: "Opt-in for messages you start", text: "Business-initiated outreach needs the customer’s permission. Record it and honor opt-outs. Outside the service window, those messages need an approved template." },
      { title: "Meta’s messaging fees", text: "Meta may charge for delivered messages depending on the customer’s market and the message category. Some replies in an open service window are free; check the current rate card before launch.", link: { href: META_PRICING, text: "Meta’s current rate card" } },
      { title: "Your existing number", text: "We check eligibility before anything changes. Moving a number can affect app access, chat history and linked devices, so you approve the path first." },
      { title: "Your customers’ privacy", text: "Customers can always ask for a person. See how we handle data.", link: { href: "/privacy", text: "Privacy policy" } },
    ],
    checklist: {
      h3: "What you need before you go live",
      items: [
        "A Meta business account, with administrator access for the person setting it up.",
        "A number for WhatsApp that passes the eligibility check, with its verification method ready.",
        "The current app or provider on that number, so we can plan any change.",
        "Your website, plus the documents and FAQs it may use, with the pages that hold current prices.",
        "Approved message templates for any outreach you start.",
        "A record of customer consent for outreach, and a way to honor opt-outs.",
        "A named teammate who owns handed-over chats, such as complaints and custom orders.",
      ],
    },
  },
  industries: {
    h2: "WhatsApp bot examples by industry",
    sub: "Explore these WhatsApp chatbot examples to see how businesses handle prices, booking requests and returns. All conversations are illustrative.",
    items: [
      { name: "Phone repair shops", q: "Is screen repair same-day?", a: "Often, yes. Which phone model is it? I’ll check before promising a time." },
      { name: "Restaurants", q: "Do you have a table tonight?", a: "Happy to check. What date, party size and time? I’ll confirm once I’ve checked availability." },
      { name: "Salons", q: "How much is a haircut?", a: "A haircut starts at $45. Would you like to check openings?" },
      { name: "Shipping and couriers", q: "How much to ship this to Austin?", a: "Standard shipping to Austin is $8 for this package." },
      { name: "Hotels", q: "Is breakfast included?", a: "Breakfast is included with the Deluxe B&B rate, served 7 to 10:30 AM. It isn’t part of the room-only rate." },
      { name: "Online stores", q: "Can I return a size that doesn’t fit?", a: "Yes, within 30 days of delivery, unworn and with tags attached." },
      { name: "Dental clinics (US)", q: "How much is a cleaning without insurance?", a: "A cleaning and check-up is $129 without insurance. We have Thursday at 10 AM or 3 PM. Shall I request one?" },
      { name: "Salons (UAE)", q: "How much is a blow-dry?", a: "A blow-dry is AED 120 and takes about 45 minutes. We have slots today at 4 PM and 6 PM." },
    ],
  },
  cost: {
    h2: "How much does a WhatsApp chatbot cost?",
    sub: "Three parts: the demo, the FreeSERP service and Meta’s messaging fees.",
    items: [],
  },
  pricing: {
    id: "pricing",
    answer:
      "The homepage demo costs $0. Connecting a business number requires a FreeSERP quote. Meta may charge separately for delivered messages, depending on the customer’s market and message category.",
    head: ["Cost component", "What it covers"],
    rows: [
      ["Demo", "$0. Test answers from your homepage before you connect WhatsApp. [Build my free demo](#start)."],
      ["FreeSERP service", "Request a quote for your number, expected message volume and required connections. We’ll confirm setup and ongoing costs before activation. [Request a setup call](/contact)."],
      ["Meta messaging", `Meta charges for eligible delivered messages based on the recipient’s market and message category. Some service replies in the open window are free from Meta; see the [current rate card](${META_PRICING}).`],
    ],
  },
  faq: [
    { q: "What is a WhatsApp AI bot?", a: "It is a business assistant that answers messages sent to your WhatsApp number. It uses approved information and can offer a person when a question needs judgment. See the [setup steps](#how-it-works) or [request a setup call](/contact)." },
    { q: "Is the WhatsApp AI chatbot free?", a: "You can [test a homepage-based demo for free](#free) without an account or card. Ask for a quote before connecting it to WhatsApp: see [pricing](#pricing)." },
    { q: "How much does a WhatsApp chatbot cost?", a: "The demo costs $0. Your live quote covers setup and ongoing FreeSERP service. Meta may also charge for eligible messages. See the [pricing breakdown](#pricing) above." },
    { q: "How do I create a WhatsApp chatbot without code?", a: "Enter your public website address, test the demo and request a setup call. We’ll review your number and help configure the business connection. See the [numbered steps](#how-it-works)." },
    { q: "Which AI supports WhatsApp?", a: "Meta AI can answer personal questions. Some businesses can use Meta’s Business AI in the app. FreeSERP connects a business assistant through the WhatsApp Business Platform." },
    { q: "Do I need the WhatsApp Business API?", a: "The free web preview needs no WhatsApp connection. FreeSERP uses the WhatsApp Business Platform, also called the API, to reply through your business number." },
    { q: "Can I keep my existing WhatsApp number?", a: "It depends on the current app, provider and account eligibility. Before making a change, confirm what will happen to app access, existing chats and linked devices. See the [pre-launch checklist](#checklist)." },
    { q: "Do I need a Business Solution Provider (BSP)?", a: "The onboarding route depends on your business setup. Tell us whether another provider already manages your number. We’ll explain the options and any provider charges before connection." },
    { q: "What do I need before going live?", a: "Prepare access to your business account and phone number, current product information, customer contact permissions and the name of the teammate who will take over chats." },
    { q: "What is the 24-hour service window?", a: "Each new customer message refreshes a 24-hour window for service replies. Outside it, a business needs an approved template for permitted outreach. Respect opt-outs and messaging permissions. See [the rules](#rules)." },
    { q: "How does the chatbot learn about my business?", a: "The demo reads your homepage. For the live service, agree on the pages, price lists, documents and FAQs it may use. Review those sources when your policies change." },
    { q: "What happens if it cannot confirm a price?", a: "It should tell the customer that it cannot confirm the price and offer help from your team. An unlisted discount or an old price should never become a quote." },
    { q: "What should a chatbot leave to a person?", a: "Refund decisions, complaints, sensitive requests and exceptions should go to an authorized teammate. Customers can also ask for a person directly." },
    { q: "Which languages does it speak?", a: "Try a question in the languages your customers use, such as English, Hindi or Spanish. Check the answers for prices and local wording before going live." },
    { q: "Can it book appointments?", a: "With booking enabled, it can offer available times. A booking is confirmed only after the calendar accepts it. Otherwise your team receives a request to confirm." },
    { q: "Can the same chatbot work on my other channels?", a: "You can reuse approved business content on your [website](/ai-chat), [Instagram](/instagram-ai-chatbot) and [Facebook Messenger](/facebook-ai-chatbot). Each channel needs its own connection and a review of available features." },
    { q: "Can it understand voice notes and images?", a: "Support depends on the configured workflow. Confirm which attachment types are enabled before launch. When a file cannot be interpreted, customers can type the question or ask for help." },
    { q: "How do I know I’m chatting with a bot?", a: "Look for an automated greeting or ask whether the reply is automated. A business can identify its assistant at the start of the chat and explain how to reach a person." },
    { q: "What are five WhatsApp chatbot tools to compare?", a: "Consider FreeSERP, Chatbase, SendPulse, Landbot and Wati. Compare live connection costs, languages, handover, integrations and setup. The right choice depends on your use case." },
    { q: "How is Meta AI different from this chatbot?", a: "Personal Meta AI helps with general questions. A FreeSERP assistant answers customers who message your business number, using the information you approve for your service." },
  ],
  final: {
    h2: "Try a WhatsApp AI chatbot with your website content",
    sub: "Test your homepage for free. When you’re ready, we’ll review pricing and check your business number with you.",
  },
};

const instagram: Channel = {
  path: "/instagram-ai-chatbot",
  brand: "instagram",
  linkText: "Instagram AI chatbot",
  title: "Instagram AI Chatbot & DM Automation | Free Demo",
  description:
    "Build a free Instagram AI chatbot demo from your website. Test replies about prices and shipping in multiple languages. No sign-up or credit card required.",
  keywords: [
    "instagram ai chatbot", "chatbot for instagram", "instagram chatbot", "instagram dm automation", "instagram dm automation tool",
    "ai chatbot instagram", "instagram dm automation free", "instagram chatbot free", "instagram dm chatbot",
  ],
  tag: "Instagram AI chatbot",
  h1: "Instagram AI chatbot for your DMs",
  intro:
    "Turn your website into answers for Instagram DMs. Test how your chatbot checks a price, explains shipping and responds in a customer’s language. Try it free before connecting your account.",
  redlined: true,
  schemaName: "FreeSERP Instagram AI Chatbot",
  secondary: { href: "/contact", text: "Request pricing" },
  form: {
    button: "Build my free demo",
    note: "Free homepage demo • No sign-up or credit card • Usually ready in 5–15 minutes",
    links: [
      { href: "#free", text: "What’s free?" },
      { href: "#pricing", text: "See pricing" },
      { href: "#setup", text: "Setup steps" },
    ],
  },
  floats: ["Answers common DMs", "From your website"],
  phoneLabel: "Example conversation",
  phone: {
    bar: "#fff", barText: "#000", bg: "#fff", mine: "linear-gradient(135deg,#7638fa,#d300c5)", mineText: "#fff", theirs: "#efefef", status: "Active now",
    chat: [
      ["visitor", "How much is the shirt from your Reel?"],
      ["agent", "Do you mean the white linen shirt or the striped cotton shirt?"],
      ["visitor", "White linen, medium."],
      ["agent", "The white linen shirt is $48. Here’s the product page. Standard delivery to Austin takes 3–5 business days."],
    ],
  },
  benefits: [
    { title: "Answers common DMs", text: "Prices, shipping and returns, answered from your own website." },
    { title: "Replies in supported languages", text: "The same verified price in English or Spanish, in the language the customer writes in." },
    { title: "Get your team involved", text: "A complaint, a missing price or a wholesale request goes to your team instead of a guess." },
    { title: "Free to try", text: "Build it from your homepage. No sign-up, no card." },
  ],
  benefitLinks: { 3: { href: "#free", text: "What’s free?" } },
  whatIs: {
    h2: "What is an Instagram AI chatbot?",
    body: [
      "An Instagram AI chatbot answers direct messages sent to a professional account. FreeSERP uses your approved business information to answer common questions. If it can’t confirm a detail, it can direct the customer to your team.",
      "The messages arrive in your business inbox. The assistant answers from the sources you approve, such as your website, documents and FAQs, and you and your team can still read and reply in Instagram.",
    ],
    compareH3: "Instagram chatbot or keyword auto-reply?",
    compareIntro:
      "A fixed reply is enough when people send one word, like PRICE or SIZE. A website-trained assistant helps when they ask a full question. Both start from the same question: “How much is the linen shirt in medium?”",
    cols: ["Keyword auto-reply", "FreeSERP AI chatbot"],
    rows: [
      ["“How much is the linen shirt in medium?”", "Sends the reply saved for the keyword, such as a size-guide link.", "Asks which shirt if it’s unclear, then quotes the price from the product page."],
      ["Variations and typos", "Matches the keywords and variations you configure.", "Interprets the question as written."],
      ["Follow-up questions", "Follows the flow you built.", "Keeps the conversation context."],
      ["Languages", "Replies in the language you wrote.", "Replies in the customer’s language, from the same source."],
      ["Unusual requests", "Can transfer to staff when configured.", "Offers a teammate when it can’t confirm an answer."],
      ["Keeping prices current", "Edit the saved replies when prices change.", "Answers from the approved source. When a price changes or two sources conflict, it withholds the amount and asks your team."],
    ],
  },
  siblingsText:
    "FreeSERP also offers a [website AI chatbot](/ai-chat), a [WhatsApp AI chatbot](/whatsapp-ai-chatbot) and a [Facebook AI chatbot](/facebook-ai-chatbot). Each channel is connected and quoted separately.",
  vendorCompare: {
    h2: "Which chatbot for Instagram fits your inbox?",
    intro:
      "A keyword reply can send a size guide when someone asks for it. An AI assistant can interpret a longer question, ask which item the customer means and check an approved source. Some products combine both approaches.",
    head: ["", "FreeSERP", "Manychat", "Chatfuel", "Personal Meta AI"],
    rows: [
      ["Starting point", "Preview replies using a public homepage before connecting.", "Configure Instagram automations and an AI knowledge library.", "Configure Instagram triggers and teach the agent business FAQs.", "General questions and personal assistance in supported markets."],
      ["Price question", "Checks the approved rate. Asks for help if the source conflicts.", "AI Replies can use saved knowledge.", "The AI can use supplied prices.", "A general answer does not establish a store’s approved price."],
      ["Language support", "Try one item in English and Spanish and confirm the same price.", "Languages depend on the configuration.", "Languages depend on the configuration.", "Availability varies by market and language."],
      ["Comments and Reels", "Only enabled triggers are listed at setup.", "Supports Instagram comment workflows.", "Supports post and Reel comment rules and DMs.", "Personal assistant rather than an inbox workflow."],
      ["Free access", "No-sign-up web demo. Request pricing for connection.", "AI Replies requires a paid plan with AI access.", "Check the current trial and included credits.", "No equivalent business setup in the personal assistant."],
    ],
    sources: [
      { text: "Manychat", href: "https://manychat.com/" },
      { text: "Chatfuel", href: "https://chatfuel.com/" },
      { text: "Meta AI", href: "https://www.meta.ai/" },
    ],
    reviewed: "Source check: 15 Dec 2026, from each product’s official pages. Meta also offers separate business tools.",
  },
  useCases: {
    h2: "What can an Instagram DM automation tool do?",
    sub: "Answer DMs and eligible Story replies from your approved information, and bring in your team when it matters.",
    items: [
      { icon: Wallet, title: "Answers “price?” DMs", text: "It asks which item the customer means before quoting, then gives the price for the selected variant from your website." },
      { icon: Package, title: "Handles size, stock and shipping", text: "“Do you have it in M?” “When will it reach Austin?” It answers from your product pages and current shipping policy, and shows stock only when it’s verified." },
      { icon: MessageCircle, title: "Replies to eligible Story replies and mentions", text: "Story replies and mentions that reach your inbox get an answer like any other DM. A Story view alone never starts a conversation." },
      { icon: CalendarCheck, title: "Offers available times", text: "For salons, clinics and studios: it offers a slot only when it’s available, and confirms once the calendar accepts it." },
      { icon: Users, title: "Routes leads to your team", text: "Collaboration requests, bulk orders and complaints go to a person. Replies from your team follow your staffed hours." },
      { icon: Clock3, title: "Answers after hours", text: "Routine questions get an automatic answer at night and on weekends. Anything that needs a person waits for your team." },
    ],
  },
  stepsId: "setup",
  steps: {
    h2: "How to create a chatbot for Instagram",
    sub: "Start with a homepage demo. Connecting your Instagram account is a separate, assisted step.",
    items: [
      { title: "Enter your website", text: "Paste your website address to build a preview from the homepage." },
      { title: "Test your replies", text: "Try a price, a return, an unknown item and a question in a second language. Live setup confirms which other pages and documents the bot can use." },
      { title: "Connect Instagram", text: "[Request setup help](/contact). Review pricing and approve access through Meta for a professional account. Read [the messaging rules](#rules) first." },
    ],
  },
  notes: [
    {
      id: "free",
      h2: "Can I try Instagram DM automation for free?",
      body: [
        "Yes. Enter your website address to test a chatbot built from your homepage. Your free demo usually takes 5–15 minutes. You can ask questions and save the private link without signing up or entering a card. Connecting your Instagram inbox is a separate step: see [pricing](#pricing).",
      ],
      cta: true,
    },
    {
      h2: "Does Instagram have its own AI chatbot?",
      body: [
        "Yes. Meta AI can answer general questions in Instagram where available. A business chatbot answers customers who message your professional account. Meta also offers business automation, so check which tools your account supports.",
        "FreeSERP answers the customers who message your account, using the business information you approve.",
      ],
    },
  ],
  features: {
    h2: "How your Instagram chatbot answers customers",
    sub: "Test your own prices, policies and tone before connecting your inbox.",
    items: [
      { title: "Checks prices against your website", text: "A price is shown only when the item, variant and amount match an approved source.", badge: "Example conversation",
        chat: [["visitor", "price for the gold hoops?"], ["agent", "The gold-plated hoops are $29, or $49 for a set of two."], ["visitor", "¿Y el set de dos?"], ["agent", "El set de dos cuesta $49."]] },
      { title: "Sounds like your brand", text: "Short and friendly. When a date isn’t on your site, it offers to ask the team.", badge: "Example conversation",
        chat: [["visitor", "is the lilac set restocking??"], ["agent", "I don’t have a restock date yet. Want me to ask the team and get back to you here?"]] },
      { title: "Requests or books a time", text: "Without a connected calendar, it sends the preferred time to your team. With one, it confirms only after the calendar accepts.", badge: "Example conversation",
        chat: [["visitor", "Can I book a lash lift on Saturday, Jan 10?"], ["agent", "Saturday, Jan 10 (CT): 11 AM or 2 PM?"], ["visitor", "11 AM"], ["agent", "I’ve sent your preferred time, Saturday 11:00 AM CT, to the team. They’ll confirm here."]] },
      { title: "Gets your team involved", text: "Collaborations, bulk orders and complaints go to a person, and automated replies stop while they take over.", badge: "Example conversation",
        chat: [["visitor", "We’d love to stock your brand in our store."], ["agent", "Thanks! This needs our team. Would you like me to pass your message on?"]] },
    ],
  },
  featuresLink: { href: "#start", text: "Test it on your homepage, free →" },
  rules: {
    h2: "Instagram DM automation rules, explained",
    sub: "What you need to connect an AI chatbot to Instagram, and the rules Meta sets for automated DMs.",
    items: [
      { title: "A professional account", text: "Connection needs an Instagram Business or Creator account and a person who can grant access. A personal account can be switched to professional in Instagram’s settings." },
      { title: "“Allow access to messages”", text: "The messaging permission and connected-tools access must be on for the login method you use. If access is missing, the setup shows what to turn on." },
      { title: "Timing rules", text: "Automatic conversation replies normally run within 24 hours of the person’s latest message. An eligible post or Reel comment can receive one private reply under separate rules. A team member may need to take over." },
      { title: "No cold DMs", text: "The bot responds to eligible incoming activity only: never to a follower list or a Reel view. It honors requests to stop. Accounts can still be restricted, so follow Meta’s rules." },
      { title: "You stay in control", text: "You approve access through Meta and never share your password with FreeSERP. You can pause or disconnect, and review connected tools in Instagram.", link: { href: "/privacy", text: "Privacy policy" } },
      { title: "Your inbox still works", text: "You and your team can still read and reply to DMs in Instagram. The chatbot works alongside you." },
    ],
  },
  industries: {
    h2: "Instagram chatbot examples for shops and service businesses",
    sub: "Fictional conversations showing the kind of DMs it answers. No customer endorsement is implied.",
    items: [
      { name: "Online stores (US)", q: "Do you ship to Austin?", a: "We do. Standard delivery to Austin takes 3–5 business days, and shipping is free on orders over $50." },
      { name: "Candle and gift shops (US)", q: "how much is the large soy candle?", a: "The large soy candle is $34, or 2 for $60. Want the link to order?" },
      { name: "Fashion and boutiques", q: "Is this dress true to size?", a: "It runs slightly small, so we suggest one size up. Here’s the size guide. Exchanges are free within 10 days." },
      { name: "Beauty and salons", q: "Do you do bridal makeup?", a: "Bridal packages start at $250 and include a trial. Which date should we check?" },
      { name: "Cafés and restaurants", q: "Are you pet friendly?", a: "Dogs are welcome on our patio. Inside, only service animals are allowed." },
      { name: "Fitness and coaching", q: "Is there a trial class?", a: "Your first class is free. We have 7:00 AM and 6:30 PM sessions (CT), Monday to Saturday. Which one would you like?" },
      { name: "Clinics", q: "Do you take new patients on Saturdays?", a: "Yes, Saturday appointments run 9 AM to 1 PM. Want me to send you the booking link?" },
      { name: "Travel and hotels", q: "Is airport pickup included?", a: "Airport pickup is included on stays of three nights or more. Otherwise it’s $35 each way (sample rate)." },
    ],
  },
  cost: {
    h2: "Instagram AI chatbot pricing",
    sub: "",
    items: [],
  },
  pricing: {
    id: "pricing",
    answer:
      "Testing your homepage costs $0. To use FreeSERP in your Instagram inbox, request a quote. We’ll confirm what’s included and any setup or ongoing fees before you connect.",
    head: ["Option", "What it covers"],
    rows: [
      ["Free demo / $0", "Test your homepage with questions about prices, shipping and returns. The preview never sends real DMs. [Build my free demo](#start)."],
      ["Live service", "Request a quote for Instagram setup and ongoing DM automation. The cost depends on the number of accounts, message volume, setup and the services you enable. We’ll explain the full cost before you connect. [Request pricing](/contact)."],
    ],
    cta: { href: "/contact", text: "Request pricing" },
  },
  faq: [
    { q: "What is an Instagram AI chatbot?", a: "It’s an assistant that answers messages sent to a connected professional Instagram account. FreeSERP uses approved business content to answer questions or direct the customer to your team." },
    { q: "Is there a free Instagram chatbot available?", a: "You can [test FreeSERP with your homepage for free](#free). No sign-up or credit card is required. This preview does not send real Instagram DMs." },
    { q: "How much does Instagram DM automation cost?", a: "The homepage demo costs $0. [Contact us](/contact) for the price of connecting your Instagram account. Ask about setup, included usage and any ongoing fees before going live. See [pricing](#pricing)." },
    { q: "Are Instagram bots illegal?", a: "Instagram provides tools for permitted messaging automation. Whether a particular use is lawful depends on what it does and the rules where you operate. Check your obligations and avoid unsolicited bulk messages. FreeSERP doesn’t support unsolicited bulk messaging." },
    { q: "Can automation get my account restricted?", a: "Restrictions are possible. Use approved access, respond only to eligible activity, honor requests to stop and stay within messaging limits. No service can guarantee an account will never be restricted. See [the rules](#rules)." },
    { q: "How do I create a chatbot for Instagram?", a: "Enter your website address and test the preview. Review the setup terms with our team, then authorize your professional Instagram account through Meta and test a message before activation. See [the setup steps](#setup)." },
    { q: "What is the best free chatbot for Instagram?", a: "Choose based on what you can test and what remains free after setup. Compare account limits, messages, languages and handover. A free preview and ongoing live inbox automation have different costs." },
    { q: "Do I need an Instagram business account?", a: "The website preview requires no Instagram account. To connect your inbox, use an eligible Instagram professional account, either Business or Creator, with permission to grant access." },
    { q: "Does Instagram have its own AI chatbot?", a: "Yes. Personal Meta AI can answer general questions where available. Meta also offers business tools. A connected business assistant can answer customers using information you approve." },
    { q: "Can ChatGPT help with Instagram?", a: "Yes. You can use ChatGPT to draft sample responses, rewrite product FAQs and plan test conversations. Sending replies through an Instagram inbox requires a separately authorized connection." },
    { q: "Can it respond to Story replies and mentions?", a: "Eligible Story interactions can reach the connected inbox. Replies depend on what Instagram makes available and the permissions you grant. A Story view alone does not start a conversation." },
    { q: "How is this different from Instagram auto-replies?", a: "A saved reply gives a prepared answer. A keyword rule can send a specific link. An AI assistant can interpret a longer question and look for an answer in the information you provide." },
    { q: "Will the chatbot sound like my brand?", a: "Try actual customer questions and review the length, language and tone of the replies. Give the assistant examples of how your team prefers to respond, then test again." },
    { q: "What happens when it can’t answer?", a: "If a price, exception or request is unclear, the assistant can ask for a detail or offer a teammate. Ask for a person whenever you need individual help." },
    { q: "Can it book appointments from Instagram DMs?", a: "When booking is enabled, it can offer available times. Treat a slot as confirmed only after the booking system accepts it. Otherwise your team needs to confirm the request." },
    { q: "Can I also use WhatsApp, Messenger and my site?", a: "Yes. You can reuse approved content on [WhatsApp](/whatsapp-ai-chatbot), [Messenger](/facebook-ai-chatbot) and [your website](/ai-chat), but each channel needs its own setup. Confirm which connections and features your plan includes." },
    { q: "Can an Instagram comment trigger a DM?", a: "Instagram permits a private reply to an eligible comment under specific conditions. Check whether your FreeSERP setup supports that trigger. A public reply is separate from a private message." },
    { q: "Can a chatbot reply to comments on Reels?", a: "Eligible Reel comments can receive a private reply. The viewer needs to reply to that message before ordinary automated follow-ups can continue. Watching the Reel alone is not a trigger." },
    { q: "How long can an automated conversation continue?", a: "Standard automated replies generally stay within 24 hours of the customer’s latest message. Eligible manual support has separate limits. A private reply to a comment has its own rules." },
    { q: "How do I pause replies or disconnect?", a: "Ask the team to pause automation before taking over a conversation. You can also review connected tools in Instagram and withdraw access. [Contact support](/contact) if messages continue unexpectedly." },
  ],
  final: {
    h2: "Try an Instagram AI chatbot with your website content",
    sub: "Test common questions about prices, products and shipping before connecting your Instagram inbox.",
  },
};

const messenger: Channel = {
  path: "/facebook-ai-chatbot",
  brand: "messenger",
  linkText: "Facebook AI chatbot",
  title: "Facebook AI Chatbot for Messenger | Free Demo",
  description:
    "Try a chatbot for Facebook Messenger that learns from your website. Check answers about prices and hours in a free demo before connecting your Page. No sign-up.",
  keywords: [
    "facebook ai chatbot", "ai chatbot for facebook", "facebook chatbot", "chatbot for facebook", "chatbot on facebook",
    "facebook messenger chatbot", "chatbot for facebook messenger", "messenger ai chatbot", "messenger chatbot examples",
  ],
  tag: "Facebook AI chatbot",
  h1: "Facebook AI chatbot for your Page",
  intro:
    "See how your chatbot answers Messenger questions about prices, hours and bookings using your website. Enter your homepage to try it free before connecting Facebook.",
  redlined: true,
  schemaName: "FreeSERP Facebook AI Chatbot",
  schemaGraph: true,
  secondary: { href: "#pricing", text: "See pricing" },
  form: {
    button: "Build my free demo",
    note: "Homepage only. No sign-up or credit card. Usually ready in 5–15 minutes.",
    links: [
      { href: "#pricing", text: "See pricing" },
      { href: "#setup", text: "Setup steps" },
      { href: "#compare", text: "Compare options" },
    ],
  },
  floats: ["Answers common Page questions", "From your website"],
  phoneLabel: "Example Messenger conversation",
  phone: {
    bar: "#fff", barText: "#050505", bg: "#fff", mine: "#0866ff", mineText: "#fff", theirs: "#f0f0f0", status: "Business Page",
    chat: [
      ["visitor", "Hi, are you open on Sunday?"],
      ["agent", "Yes, Sunday 11 AM to 9 PM (from our hours page)."],
      ["visitor", "Table for Sunday?"],
      ["agent", "Happy to check. How many people, and what time? I’ll confirm once I’ve checked availability."],
    ],
  },
  benefits: [
    { title: "Answers common Page questions", text: "Hours, prices and directions, answered from your website." },
    { title: "Replies in supported languages", text: "The same price in English or Spanish: “$39 for four” / “$39 para cuatro”." },
    { title: "Your team can take over", text: "When a question needs a person, such as a refund or a missing price, your team can take over." },
    { title: "Free to try", text: "Build it from your homepage. No sign-up, no card." },
  ],
  benefitLinks: { 3: { href: "#start", text: "Enter your website" } },
  whatIs: {
    h2: "What is a Facebook AI chatbot for Messenger?",
    body: [
      "A Facebook Messenger chatbot answers messages people send to your business Page. FreeSERP uses information you provide, such as your website and approved FAQs, and can bring in your team when a customer needs help.",
      "The free preview reads your homepage only. A live chatbot can use the approved documents and FAQs agreed at setup. It isn’t Meta AI, the personal assistant people may see in Facebook: [compare the options](#compare).",
    ],
    compareH3: "Which chatbot fits your Facebook Page?",
    compareIntro:
      "Meta AI is the personal assistant you may see in Facebook. For a business Page, compare tools that can answer customer messages. A menu can guide a fixed task, while an AI assistant can interpret a question in the customer’s own words.",
    cols: ["Meta Business Agent", "Flow builders (e.g. Manychat, Chatfuel)", "FreeSERP"],
    rows: [
      ["Best fit", "Explore Meta’s own business assistant for customer conversations on eligible accounts.", "Design a repeatable sequence, such as a menu, a comment trigger or a series of lead questions.", "Test how your website answers real customer questions before connecting a Page."],
      ["First step", "Check availability in Meta’s business tools and supply the requested business information.", "Choose a trigger or template and define what happens next. Some tools also support AI.", "Enter a homepage URL. Try the preview without an account."],
      ["Prices and data", "Review the catalog or business information the agent uses. Test a changed price.", "Use configured messages, a linked data source or an AI step. Check how each is updated.", "Compare the answer with your product page. Ask your team to confirm when prices conflict."],
      ["Languages and staff", "Check local language support and configure when staff step in.", "Check the product’s translation, assignment and inbox settings.", "Test a supported language and ask to speak with a person."],
      ["Access and cost", "Check the terms available to your business and region.", "Compare free limits, paid automation, AI usage and seats for each provider.", "The web demo is free. [Live Page service](#pricing) is quoted separately."],
    ],
    compareNote:
      "Try the same question everywhere: “How much is the family meal, and can I pick it up on Sunday?” Reviewed December 15, 2026: [Meta AI](https://www.meta.ai/), [Manychat](https://manychat.com/), [Chatfuel](https://chatfuel.com/).",
  },
  siblingsText:
    "FreeSERP also offers a [website AI chatbot](/ai-chat), a [WhatsApp AI chatbot](/whatsapp-ai-chatbot) and an [Instagram AI chatbot](/instagram-ai-chatbot). Each channel is connected and quoted separately.",
  useCases: {
    h2: "What can a Facebook Messenger chatbot do?",
    sub: "Incoming Page messages, chats started from ads, booking requests and handover: tasks you can test with your own website.",
    items: [
      { icon: MessageCircleQuestion, title: "Answers common Page questions", text: "Hours, prices and directions that are visible on your site. If a detail isn’t there, it offers the right contact route instead of guessing." },
      { icon: Megaphone, title: "Answers chats started from ads", text: "When someone taps “Send message” on your ad and then sends a message, the chatbot answers that conversation." },
      { icon: CalendarCheck, title: "Requests or books a time", text: "It checks the date, time and time zone, and shows “Booked” only after the calendar confirms. Otherwise your team confirms the request." },
      { icon: Wallet, title: "Checks prices against your website", text: "It quotes the price your website lists. If two pages show conflicting offers, it asks your team instead of choosing one." },
      { icon: Users, title: "Your team can take over", text: "Complaints, refunds and custom quotes go to a person, and automated replies pause while they handle the chat." },
      { icon: Clock3, title: "Answers after hours", text: "Customers can ask routine questions when your team is offline. If they need a person, the reply says when your team is available." },
    ],
  },
  stepsId: "setup",
  steps: {
    h2: "How to add a chatbot to your Facebook Page in 3 steps",
    sub: "Try it on your own website first, then connect your Page with our help.",
    jump: { href: "#rules", text: "What access do I need?" },
    items: [
      { title: "Build the preview", text: "Enter your website. The free preview reads your public homepage only, and your private link lets you return to it." },
      { title: "Test it like a customer", text: "Ask a known price, a detail your site doesn’t have, a question in another supported language and a request for a person." },
      { title: "Connect your Facebook Page", text: "[Request setup help](/contact). We connect a Page you’re authorized to manage and test a message in Messenger before replies go live." },
    ],
  },
  features: {
    h2: "How your Facebook chatbot answers customers",
    sub: "Four behaviors you can test before connecting your Page.",
    items: [
      { title: "Checks prices against your website", text: "The answer quotes the menu price and where it came from.", badge: "Example conversation",
        chat: [["visitor", "How much is the family meal?"], ["agent", "The menu lists $39 for four people. It includes two sides. Would you like the menu link?"]] },
      { title: "Replies in their language", text: "Spanish and English, with the same price, hours and service area.", badge: "Example conversation",
        chat: [["visitor", "¿Hacen entregas a domicilio?"], ["agent", "Sí, entregamos a menos de 3 millas, de 11 a. m. a 9 p. m."]] },
      { title: "Requests a table", text: "Without a connected booking system, it sends the request and says who confirms it.", badge: "Example conversation",
        chat: [["visitor", "Can I book a table for Friday at 8 PM, for 6?"], ["agent", "Request received for Friday, 8:00 PM CT, for 6. Our host team will confirm here."]] },
      { title: "Your team takes over", text: "Refunds and complaints go to a person, and the bot pauses while they reply.", badge: "Example conversation",
        chat: [["visitor", "I was charged twice for my order."], ["agent", "Sorry about that. This needs our team. Would you like me to pass it to them now?"]] },
    ],
  },
  featuresLink: { href: "#start", text: "Try a question from your own website →" },
  rules: {
    h2: "Facebook Messenger bot rules, explained",
    sub: "Reviewed December 15, 2026. What you need to connect your Page, and the rules Meta sets for automated messages.",
    items: [
      { title: "A Facebook Page you’re authorized to manage", text: "Messenger chatbots work on Facebook Pages, not personal profiles. Setup checks that you have the access needed to connect the Page." },
      { title: "Chat on your website", text: "Facebook retired its Messenger chat plugin for websites in 2024. A website widget and a Facebook Page inbox are different: for on-site questions, use the website chatbot.",
        link: { href: "/ai-chat", text: "Website AI chatbot" } },
    ],
  },
  rulesTable: {
    head: ["Rule", "What it means for your Page"],
    rows: [
      ["Standard window", "Most Messenger conversations allow replies for 24 hours after the customer’s latest qualifying action. A bot reply doesn’t restart the clock."],
      ["Ad-started chat", "Eligible Click-to-Messenger chats may allow up to seven days from the first customer message after the ad click. A click alone isn’t enough."],
      ["Human Agent", "A person may respond to an unresolved support issue within seven days of the customer’s message when the Human Agent route is permitted."],
      ["Private replies", "An eligible Page comment can receive one private reply within seven days. The conversation continues only after the person responds."],
      ["Retired tags", "On April 27, 2026, Meta stopped accepting three old message tags for account, confirmed event and post-purchase updates."],
      ["30-second rule", "Bots registered as automated must respond to text, quick replies, buttons and menu choices within 30 seconds. The welcome “Get Started” tap is excluded."],
    ],
    note: "Automated replies identify the assistant and give a route to a person. Using an approved connection doesn’t guarantee a Page will never be restricted.",
    sources: [
      { text: "Meta messaging policy", href: "https://developers.facebook.com/docs/messenger-platform/policy/policy-overview" },
      { text: "Sending messages and tags", href: "https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags" },
    ],
  },
  industries: {
    h2: "Facebook Messenger chatbot examples by industry",
    sub: "Illustrative conversations: the kind of Messenger questions it answers, from each business’s own website.",
    items: [
      { name: "Restaurants", q: "How much is the family meal?", a: "The menu lists $39 for four people. It includes two sides. Would you like the menu link?" },
      { name: "Real estate", q: "Is the Austin two-bedroom available?", a: "The listing shows $1,850 a month. I can ask the leasing team to check availability. When would you like to move?" },
      { name: "Coworking spaces", q: "Can I get a day pass?", a: "A day pass is $25 and includes Wi-Fi and coffee. Our weekday hours are 8 a.m. to 6 p.m." },
      { name: "Home services (US)", q: "Do you service AC units in Austin?", a: "Yes. AC service starts at $89 per unit. What’s your ZIP code so we can check the service area?" },
      { name: "Education and classes", q: "When is the next Saturday class?", a: "The next class starts January 9 at 10 a.m. Central time. Would you like the registration link?" },
      { name: "Auto repair shops", q: "Can you quote an oil change?", a: "Oil changes start at $49. What’s the year, make and model of your car?" },
      { name: "Online stores (US)", q: "Do you have the large navy hoodie?", a: "The navy hoodie is $45. I’ll need to check whether large is in stock. Would you like me to ask?" },
    ],
  },
  cost: {
    h2: "How much does a Facebook Messenger chatbot cost?",
    sub: "",
    items: [],
  },
  pricing: {
    id: "pricing",
    answer:
      "The website demo is $0. Connecting your Facebook Page is a separate service, quoted before you connect. The quote depends on the Page, expected message volume, setup and the features you enable.",
    head: ["Option", "What it covers"],
    rows: [
      ["Free website demo • $0", "Test answers from your homepage in a private web demo: no sign-up, no card, homepage only, usually 5–15 minutes. The preview doesn’t connect to Messenger or send messages to your customers. [Build my free demo](#start)."],
      ["Live Facebook Page", "Connecting your Page is a separate service. Request a quote for setup and ongoing messaging before you connect. [Request pricing](/contact)."],
    ],
    cta: { href: "/contact", text: "Request pricing" },
  },
  faq: [
    { q: "What is a Facebook AI chatbot?", a: "It’s an assistant that answers questions people send to your Facebook Page in Messenger. FreeSERP uses information from your website and other approved sources to answer customers." },
    { q: "Are there AI chatbots on Facebook?", a: "Yes. You may see Meta AI in Facebook, and businesses can connect assistants to their Pages. When you message a business, you may be speaking with its own chatbot or a team member." },
    { q: "What is the new AI thing on Facebook?", a: "If you see the Meta AI icon, that’s Meta’s personal assistant. You can ask it general questions. A business Page may use a separate tool to answer questions about its products, hours or services." },
    { q: "Is the Meta AI chatbot free?", a: "Meta offers its personal assistant free for everyday use where available. Business messaging tools have their own eligibility and pricing. The FreeSERP homepage preview is free to try." },
    { q: "Is a Messenger chatbot the same as Meta AI?", a: "They serve different purposes. Meta AI helps individuals. Meta Business Agent and services such as FreeSERP help businesses respond to customers. [Compare the options](#compare) above." },
    { q: "Can I add a bot to a personal Facebook profile?", a: "FreeSERP connects to a Facebook Page you’re authorized to manage. You can try the website demo before connecting a Page." },
    { q: "Is the FreeSERP Messenger chatbot free?", a: "The web demo costs $0. You can test answers from your homepage without signing up or entering a card. The preview doesn’t connect your Page. Live Messenger service is [priced separately](#pricing)." },
    { q: "How much do Facebook bots cost?", a: "The cost depends on the provider, setup and usage. FreeSERP’s preview is free. Request a live quote for your Page to see the setup fee, included messages and ongoing cost before you connect. See [pricing](#pricing)." },
    { q: "How do I add a chatbot to my Facebook Page?", a: "Enter your homepage, test a few customer questions, then request setup help. You’ll need permission to connect the Page. Test a message in Messenger before enabling live replies. See [the setup steps](#setup)." },
    { q: "Do I need to code?", a: "No coding is needed to build the homepage preview. For live Page setup, our team can guide you through authorization and testing. Never share your Facebook password." },
    { q: "Can using a chatbot get my Page restricted?", a: "Yes, a Page can face restrictions for violating Meta’s rules. Connect through approved tools, identify automated replies, respect opt-outs and check when your Page may send messages. See [the rules](#rules)." },
    { q: "Will everyone who clicks my ad get a reply?", a: "A click alone doesn’t start an automated conversation. When someone sends your Page a message from a Click-to-Messenger ad, a connected chatbot can respond to that conversation." },
    { q: "How long can my Page reply on Messenger?", a: "Most chats allow 24 hours after a qualifying customer action. Eligible ad chats may allow up to seven days from the first message. A separate seven-day option can apply to human support. See [the rules](#rules) above." },
    { q: "Can a Facebook chatbot reply to comments?", a: "Eligible Page comments can receive one private Messenger reply within seven days. Public replies are separate. Ask us whether comment automation is enabled for your Page before promoting it." },
    { q: "Can a Messenger chatbot collect leads?", a: "A chat can help you learn what a customer needs and ask whether they want a callback. Confirm which contact fields and team routing options are available for your setup." },
    { q: "What happens if the chatbot cannot answer?", a: "When a price or detail can’t be confirmed, the assistant should say so and offer a way to reach your team. A customer can also ask for a person." },
    { q: "Can I still answer messages myself?", a: "Yes. Your team can step in for complaints, special requests and other conversations that need a person. Agree on who handles a chat before turning automation back on." },
    { q: "Which languages does it support?", a: "Try a question in the languages your customers use. For example, ask the same price question in English and Spanish. Check the translated reply and amount before connecting your Page." },
    { q: "Can I use it on my website, Instagram and WhatsApp?", a: "FreeSERP also offers [website](/ai-chat), [Instagram](/instagram-ai-chatbot) and [WhatsApp](/whatsapp-ai-chatbot) chatbots. Each channel needs its own setup. Check which channels your plan includes." },
    { q: "Can I still add the old Messenger plugin to my site?", a: "Facebook retired its website chat plugin in 2024. Use a [website chatbot](/ai-chat) for on-site questions and a Messenger chatbot for messages sent to your Facebook Page." },
  ],
  final: {
    h2: "See how your Facebook chatbot answers a customer",
    sub: "Enter your website to test a free preview. Connect your Page when you’re ready.",
  },
};

/** Keyed by the brand mark each page shows. */
export const CHANNELS = { whatsapp, instagram, messenger } satisfies Record<string, Channel>;
