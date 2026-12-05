import { CalendarCheck, Clock3, Languages, Megaphone, MessageCircle, MessageCircleQuestion, Package, Users, Wallet } from "lucide-react";
import type { Brand } from "./brand-icons";

// The copy of the channel landing pages (/whatsapp-ai-chatbot, /instagram-ai-chatbot, /facebook-ai-chatbot), rendered
// by ChannelLanding. Product claims stay within what /ai-chat promises; Meta's rules are as Meta publishes them.

type Icon = typeof Clock3;
type Line = ["visitor" | "agent", string];
type Item = { title: string; text: string };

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
  whatIs: { h2: string; body: string[]; compareH3: string; cols: [string, string]; rows: [string, string, string][] };
  useCases: { h2: string; sub: string; items: (Item & { icon: Icon })[] };
  steps: { h2: string; sub: string; items: Item[] };
  features: { h2: string; sub: string; items: (Item & { chat: Line[]; badge?: string })[] };
  rules: { h2: string; sub: string; items: (Item & { link?: { href: string; text: string } })[] };
  industries: { h2: string; sub: string; items: { name: string; q: string; a: string }[] };
  faq: { q: string; a: string }[];
  final: { h2: string; sub: string };
};

const FREE: Item = { title: "Free to try", text: "Build it from your website in minutes. No sign-up, no card." };
const UNSURE: Item = { title: "Hands over when unsure", text: "It never guesses. Your team picks up anything it can't answer." };
const SITE_STEP: Item = {
  title: "Enter your website",
  text: "Type your website address above. Our AI reads your pages and builds an assistant that knows your products, prices and policies.",
};

const whatsapp: Channel = {
  path: "/whatsapp-ai-chatbot",
  brand: "whatsapp",
  linkText: "WhatsApp AI chatbot",
  title: "WhatsApp AI Bot & Chatbot for Business: Free Demo | FreeSERP",
  description:
    "A WhatsApp AI bot that learns your website, answers customers 24/7 in their own language, books appointments and hands over to your team. Try a free demo.",
  keywords: [
    "whatsapp ai chatbot", "whatsapp ai bot", "whatsapp chatbot for business", "ai chatbot for whatsapp", "whatsapp business chatbot",
    "whatsapp business api chatbot", "whatsapp automation", "free whatsapp chatbot", "whatsapp customer support bot",
  ],
  tag: "WhatsApp AI chatbot",
  h1: "WhatsApp AI chatbot for your business",
  intro:
    "Your customers already message you on WhatsApp. Our AI bot learns your website, then answers them in seconds, day and night: prices, stock, bookings and directions, in the language they write in. Try it free on your own website first.",
  phone: {
    bar: "#008069", barText: "#fff", bg: "#efeae2", mine: "#d9fdd3", mineText: "#111b21", theirs: "#fff", status: "online",
    chat: [
      ["visitor", "Hi, is the Galaxy S24 in stock?"],
      ["agent", "Hi! Yes, the Galaxy S24 (256 GB) is in stock at ₹74,999, with a free screen guard."],
      ["visitor", "Can I come by today?"],
      ["agent", "Of course! We're open until 9 pm at MG Road. Shall I book you a 6 pm slot?"],
    ],
  },
  benefits: [
    { title: "Replies in seconds", text: "Every WhatsApp message gets an answer, at 2 pm or 2 am." },
    { title: "Every language", text: "Hindi, Hinglish, English, Spanish: it replies in the customer's own." },
    UNSURE,
    FREE,
  ],
  whatIs: {
    h2: "What is a WhatsApp AI chatbot?",
    body: [
      "A WhatsApp AI chatbot is software that reads the messages customers send to your WhatsApp Business number and replies on its own, in natural language. Instead of a fixed menu (“reply 1 for prices”), it understands the question however the customer typed it, finds the answer in what it knows about your business, and writes back the way a trained member of your team would.",
      "Ours learns from your website, plus any documents and FAQs you add. So when someone asks about a price, an opening time or a delivery area, the answer comes from your own pages, not from the internet. When it doesn't know, it says so and passes the chat to your team.",
      "It runs on Meta's official WhatsApp Business Platform, so customers keep chatting with your number, as they do today. The free WhatsApp Business app offers greeting messages, away messages and quick replies you write in advance; an AI bot actually reads each question and answers it.",
    ],
    compareH3: "AI chatbot vs rule-based WhatsApp bot",
    cols: ["Rule-based bot", "FreeSERP AI chatbot"],
    rows: [
      ["Questions typed in any way", "Only exact keywords or menu numbers", "Understood, typos and slang included"],
      ["Where answers come from", "Scripts you write and keep updating", "Your website, documents and FAQs"],
      ["Languages", "One flow per language", "Replies in the customer's language"],
      ["A new product or price", "Edit every flow by hand", "Learns it from your website"],
      ["A question it can't answer", "Loops back to the menu", "Says so and hands over to your team"],
      ["Setup time", "Days of flow building", "Minutes, from your website address"],
    ],
  },
  useCases: {
    h2: "What a WhatsApp AI bot does for your business",
    sub: "The questions that fill your WhatsApp every day, answered while your team gets on with everything else.",
    items: [
      { icon: MessageCircleQuestion, title: "Answers FAQs instantly", text: "Opening hours, delivery areas, return policy, payment options: answered in seconds from your own pages, the first time they're asked and the thousandth." },
      { icon: Wallet, title: "Quotes the right prices", text: "It quotes prices exactly as your website lists them, and checks every amount before it's sent, so it never makes up a discount." },
      { icon: CalendarCheck, title: "Books appointments", text: "Turn booking on and it offers your free slots, takes a name and number, and confirms the time, right inside the chat." },
      { icon: Users, title: "Hands over to your team", text: "Complaints, custom orders, anything it isn't sure about: it tells the customer a person will reply, and your team picks up the chat with the full history." },
      { icon: Clock3, title: "Covers nights and weekends", text: "Messages don't stop at closing time. Instead of an away message, customers get a real answer, and you start the day with bookings, not a backlog." },
      { icon: Languages, title: "Speaks your customers' language", text: "Customers write in Hindi, Hinglish, Tamil, Arabic or English, and it replies in theirs, with no separate setup for each language." },
    ],
  },
  steps: {
    h2: "How to set up a WhatsApp AI chatbot",
    sub: "Try it on your own website first. Going live on WhatsApp takes one call with our team.",
    items: [
      SITE_STEP,
      { title: "Test it like a customer", text: "Ask it what your customers ask on WhatsApp and share your private link with your team. Anything it should know better, we add from your documents and FAQs." },
      { title: "Go live on your number", text: "We connect it to your WhatsApp Business number through Meta's official WhatsApp Business Platform, then teach it every page of your website." },
    ],
  },
  features: {
    h2: "Built for WhatsApp chats that turn into sales",
    sub: "Accurate answers, your prices, your tone, and a person whenever it matters.",
    items: [
      { title: "Never invents prices", text: "Every amount in a reply is checked against your own pages before it's sent.", badge: "Price checked against your website",
        chat: [["visitor", "How much is the 2-year warranty?"], ["agent", "The 2-year extended warranty is ₹2,499 for phones under ₹50,000."]] },
      { title: "Replies in their language", text: "Hindi, Hinglish, English or Arabic: it answers in whatever the customer writes.",
        chat: [["visitor", "Bhaiya, home delivery milega?"], ["agent", "Haan ji! 5 km tak free home delivery hai, same day."]] },
      { title: "Books the appointment", text: "It offers your free slots and confirms the booking in the same chat.",
        chat: [["visitor", "Can I get my screen fixed tomorrow?"], ["agent", "Yes! Tomorrow we have 11 AM, 2 PM or 5 PM. Which suits you?"], ["visitor", "2 PM"], ["agent", "Booked: tomorrow, 2 PM. See you then!"]] },
      { title: "Knows when to hand over", text: "Complaints and special requests go to your team, with the whole conversation attached.", badge: "Handed over to your team",
        chat: [["visitor", "My order arrived damaged."], ["agent", "I'm sorry about that. I've passed this to our team, and someone will reply here shortly."]] },
    ],
  },
  rules: {
    h2: "WhatsApp Business rules, explained",
    sub: "What you need before an AI chatbot can answer on WhatsApp, and the rules Meta sets for it. We handle the setup with you.",
    items: [
      { title: "The WhatsApp Business Platform", text: "An AI bot connects through Meta's WhatsApp Business Platform, often called the WhatsApp API, not the free app. You need a Meta business account and a number for WhatsApp; we set both up with you." },
      { title: "The 24-hour customer service window", text: "When a customer messages you, you can reply freely for 24 hours from their last message. That's where the AI chatbot works: every reply goes out inside that window." },
      { title: "Templates for messages you start", text: "To message someone first, or after 24 hours, WhatsApp requires a pre-approved message template and the customer's opt-in. Reminders and offers use templates; chatbot replies don't." },
      { title: "Meta's messaging fees", text: "Meta charges for template messages by country and by type: marketing, utility and authentication. Rates change, so we confirm the current ones for your country before you go live." },
      { title: "Your existing number", text: "A number you already use on WhatsApp can usually be connected. Before anything changes, we check your number and explain what happens to your current chats." },
      { title: "Your customers' privacy", text: "Your chatbot answers only from your own information and never sees another business's data. Customers can always reach a person." },
    ],
  },
  industries: {
    h2: "WhatsApp AI chatbot examples by industry",
    sub: "The kind of questions it answers, from each business's own website.",
    items: [
      { name: "Mobile phone shops", q: "Is screen repair same-day?", a: "Yes, for most models. Drop it in before 2 pm and collect it by 7 pm." },
      { name: "Restaurants", q: "Do you have a table for 6 tonight?", a: "We do: 8 pm or 9:30 pm. Shall I book 8 pm under your name?" },
      { name: "Clinics and salons", q: "How much is a hair spa?", a: "A hair spa is ₹1,200 and takes about an hour. We're free tomorrow at 11 AM or 4 PM." },
      { name: "Courier companies", q: "Do you deliver to Pune?", a: "Yes, next-day delivery to Pune for parcels booked before 6 pm, from ₹149." },
      { name: "Hotels", q: "Is breakfast included?", a: "Breakfast is included with Deluxe and Suite rooms, served 7 to 10:30 am." },
      { name: "Online stores", q: "Can I return a size that doesn't fit?", a: "Yes, within 15 days, unworn with tags. Pick-up from your door is free." },
    ],
  },
  faq: [
    { q: "What is a WhatsApp AI bot?", a: "It's an AI assistant connected to your WhatsApp Business number. It reads each customer's message, understands it, and replies on its own using what it has learned from your website, documents and FAQs. When it can't help, it hands the chat to your team." },
    { q: "Is the WhatsApp AI chatbot free?", a: "The demo is free: enter your website and chat with your own AI assistant, with no sign-up and no credit card. To put it on your WhatsApp number, our team will talk you through the options. Meta's own fees for template messages are separate and depend on your country." },
    { q: "Do I need the WhatsApp Business API?", a: "Yes. The free WhatsApp Business app supports greeting messages, away messages and quick replies, not AI answers. An AI chatbot connects through Meta's WhatsApp Business Platform (the API). We set up the connection with you, so you don't need a developer." },
    { q: "Can I use my existing WhatsApp number?", a: "Usually, yes. A number you already use can be connected to the WhatsApp Business Platform. Our team checks your number and explains what happens to your current chats before anything changes." },
    { q: "How does it know about my business?", a: "It reads your website: your products, services, prices, policies and contact details. You can add documents and FAQs on top. It answers only from that information, never from guesses." },
    { q: "What happens when it doesn't know the answer?", a: "It doesn't make one up. It tells the customer a member of your team will reply, and your team picks up the conversation with everything said so far." },
    { q: "Which languages does it speak?", a: "It replies in the language each customer writes in, including Hindi, Hinglish, English, Spanish, Arabic and many more, without a separate bot for each." },
    { q: "Can it book appointments on WhatsApp?", a: "Yes. Turn booking on and it offers your free slots, takes the customer's name and number, and confirms the appointment in the chat." },
    { q: "What is the WhatsApp 24-hour window?", a: "After a customer messages you, you have 24 hours from their last message to reply freely. The AI chatbot answers well inside that window. To start a conversation yourself, or after 24 hours, WhatsApp requires an approved message template." },
    { q: "Can the same chatbot work on Instagram, Facebook and my website?", a: "Yes. One assistant, trained once on your business, can answer on WhatsApp, Instagram DMs, Facebook Messenger and your website." },
  ],
  final: { h2: "See your WhatsApp AI chatbot in action", sub: "Enter your website and chat with your own assistant in minutes. Then we'll put it on your WhatsApp number." },
};

const instagram: Channel = {
  path: "/instagram-ai-chatbot",
  brand: "instagram",
  linkText: "Instagram AI chatbot",
  title: "Instagram AI Chatbot for DMs: Try It Free | FreeSERP",
  description:
    "An Instagram AI chatbot that answers your DMs and story replies 24/7 from your website: prices, sizes, stock and bookings, in every language. Try it free.",
  keywords: [
    "instagram ai chatbot", "instagram chatbot", "instagram dm automation", "automate instagram dms", "instagram dm bot", "instagram auto reply",
    "ai chatbot for instagram", "instagram chatbot for business",
  ],
  tag: "Instagram AI chatbot",
  h1: "Instagram AI chatbot that answers every DM",
  intro:
    "“Price?” “Is this in M?” “Do you ship to Delhi?” Our AI learns your website and answers your Instagram DMs and story replies in seconds, day and night, so no follower goes cold waiting. Try it free on your own website first.",
  phone: {
    bar: "#fff", barText: "#000", bg: "#fff", mine: "linear-gradient(135deg,#7638fa,#d300c5)", mineText: "#fff", theirs: "#efefef", status: "Active now",
    chat: [
      ["visitor", "Hi! Is the linen shirt from your reel available in M?"],
      ["agent", "Hi! Yes, the white linen shirt is in stock in M at ₹1,799. Shipping is free over ₹999."],
      ["visitor", "Do you ship to Jaipur?"],
      ["agent", "We do! Orders reach Jaipur in 3 to 5 days. You can order it here: yourbrand.com/linen-shirt"],
    ],
  },
  benefits: [
    { title: "Answers in seconds", text: "Every DM and story reply gets an answer while the follower is still interested." },
    { title: "Every language", text: "It replies in the language each follower writes in, Hinglish included." },
    UNSURE,
    FREE,
  ],
  whatIs: {
    h2: "What is an Instagram AI chatbot?",
    body: [
      "An Instagram AI chatbot replies to the direct messages your business account receives, automatically and in natural language. Keyword auto-replies only react to set words (“comment PRICE”), so anything phrased differently gets no useful answer. An AI chatbot understands the question as it was written and answers it.",
      "Ours learns your business from your website, plus documents and FAQs you add: your products, sizes, prices, shipping, policies and contact details. Story replies and story mentions arrive in your DMs too, so it answers those the same way. When a question needs a person, it hands the chat to your team.",
      "It connects through Meta's official messaging tools for Instagram. You never share your Instagram password, and your account keeps working exactly as before.",
    ],
    compareH3: "AI chatbot vs keyword auto-reply on Instagram",
    cols: ["Keyword auto-reply", "FreeSERP AI chatbot"],
    rows: [
      ["“How much is this?”", "Only if the follower types your keyword", "Answers the question as written"],
      ["Sizes, stock and shipping", "One canned message for everyone", "The answer for that product and city"],
      ["Follow-up questions", "Starts over", "Remembers the conversation"],
      ["Languages", "The language you wrote it in", "The follower's own language"],
      ["Unusual requests", "Ignored, or a generic reply", "Handed to your team"],
      ["Keeping it up to date", "Rewrite replies by hand", "Learns changes from your website"],
    ],
  },
  useCases: {
    h2: "What an Instagram AI chatbot does for your business",
    sub: "Instagram is where people discover you. The chatbot makes sure every DM that discovery starts gets an answer.",
    items: [
      { icon: Wallet, title: "Answers “price?” DMs", text: "The most common DM gets a real answer, not silence: it asks which product if it needs to, then gives the price from your website and a link to buy." },
      { icon: Package, title: "Handles size, stock and shipping", text: "“Do you have it in M?” “When will it reach Chennai?” It answers from your own product pages and shipping policy." },
      { icon: MessageCircle, title: "Replies to story replies and mentions", text: "Story replies and mentions land in your DMs. Each one gets a friendly, on-brand reply instead of sitting unread." },
      { icon: CalendarCheck, title: "Books appointments", text: "For salons, clinics, studios and coaches: it offers your free slots and confirms the booking inside the DM." },
      { icon: Users, title: "Hands hot leads to your team", text: "Bulk orders, collaborations and complaints go straight to a person, with the full conversation attached." },
      { icon: Clock3, title: "Works while you post, sleep and travel", text: "Followers message at midnight and on Sundays. They get an answer then, not on Monday morning." },
    ],
  },
  steps: {
    h2: "How to set up an Instagram AI chatbot",
    sub: "Try it on your own website first. Connecting it to Instagram takes one call with our team.",
    items: [
      SITE_STEP,
      { title: "Test it like a follower", text: "Ask it what your followers ask in DMs and share your private link with your team. Anything it should know better, we add from your documents and FAQs." },
      { title: "Connect your Instagram account", text: "We connect it to your Instagram professional account through Meta's official tools. No password sharing and nothing to install." },
    ],
  },
  features: {
    h2: "Built for Instagram DMs that convert",
    sub: "Fast, accurate answers in your brand's voice, and a person whenever it matters.",
    items: [
      { title: "Never invents prices", text: "Every amount in a reply is checked against your own website before it's sent.", badge: "Price checked against your website",
        chat: [["visitor", "price for the gold hoops?"], ["agent", "The gold-plated hoops are ₹899, or ₹1,499 for a set of two."]] },
      { title: "Sounds like your brand", text: "Short, friendly and on-brand, the way your team would reply in a DM.",
        chat: [["visitor", "omg is the lilac set restocking??"], ["agent", "Yes! The lilac set is back this Friday at 7 pm. Turn on post notifications so you don't miss it!"]] },
      { title: "Books from the DM", text: "It offers your free slots and confirms the booking without leaving Instagram.",
        chat: [["visitor", "Can I book a lash lift this week?"], ["agent", "Sure! Thursday at 3 PM or Saturday at 11 AM?"], ["visitor", "Saturday"], ["agent", "Booked: Saturday, 11 AM. See you then!"]] },
      { title: "Hands over when it matters", text: "Collabs, bulk orders and complaints go to your team with the whole chat.", badge: "Handed over to your team",
        chat: [["visitor", "We'd love to stock your brand in our store."], ["agent", "How lovely! I've passed this to our team, and someone will reply here shortly."]] },
    ],
  },
  rules: {
    h2: "Instagram DM automation rules, explained",
    sub: "What you need to connect an AI chatbot to Instagram, and the rules Meta sets for automated DMs. We handle the setup with you.",
    items: [
      { title: "A professional account", text: "The chatbot works with Instagram Business and Creator accounts. Switching a personal account to professional is free and takes a minute in Instagram's settings." },
      { title: "“Allow access to messages”", text: "In Instagram's message settings, under Connected tools, “Allow access to messages” must be on so the chatbot can read and answer your DMs." },
      { title: "The 24-hour reply window", text: "Meta lets automated replies go out within 24 hours of a follower's last message. The AI chatbot replies in seconds, well inside that window." },
      { title: "No cold DMs", text: "Automation answers people who message you first. It can't send unsolicited DMs, which keeps your account in good standing with Meta." },
      { title: "Never share your password", text: "The connection goes through Meta's official login. A tool that asks for your Instagram password is breaking Meta's rules and putting your account at risk." },
      { title: "Your inbox still works", text: "You and your team can still read and reply to DMs in Instagram. The chatbot works alongside you, not instead of you." },
    ],
  },
  industries: {
    h2: "Instagram AI chatbot examples by industry",
    sub: "The kind of DMs it answers, from each business's own website.",
    items: [
      { name: "Fashion and boutiques", q: "Is this dress true to size?", a: "It runs slightly small, so we suggest one size up. Exchanges are free within 10 days." },
      { name: "Beauty and salons", q: "Do you do bridal makeup at home?", a: "Yes, within city limits. Bridal packages start at ₹15,000 and include a trial session." },
      { name: "Cafés and restaurants", q: "Are you pet friendly?", a: "Yes! Dogs are welcome on our terrace, and there's even a pup menu." },
      { name: "Fitness and coaching", q: "Is there a trial class?", a: "Your first class is free. Mornings at 7 and evenings at 6:30, Monday to Saturday." },
      { name: "Clinics", q: "How much is teeth whitening?", a: "In-clinic whitening is ₹8,000 and takes about an hour. Shall I check this week's slots?" },
      { name: "Travel and hotels", q: "Is airport pickup included?", a: "Airport pickup is free for stays of 3 nights or more; otherwise it's ₹1,200 each way." },
    ],
  },
  faq: [
    { q: "What is an Instagram AI chatbot?", a: "It's an AI assistant connected to your Instagram professional account. It reads your DMs and story replies, understands each question, and answers on its own using what it learned from your website, documents and FAQs. When a person is needed, it hands over to your team." },
    { q: "Is the Instagram AI chatbot free to try?", a: "Yes. Enter your website and chat with your own AI assistant for free, with no sign-up and no credit card. To connect it to your Instagram account, our team will walk you through the options." },
    { q: "Are Instagram chatbots allowed?", a: "Yes, when they use Meta's official messaging tools and follow its rules: reply to people who messaged you first, within 24 hours of their last message. Ours connects through Meta's official tools and never asks for your password." },
    { q: "Do I need an Instagram business account?", a: "You need an Instagram professional account, either Business or Creator. A personal account can be switched to professional for free in Instagram's settings." },
    { q: "Can it reply to story replies and mentions?", a: "Yes. Story replies and story mentions arrive in your DMs, and the chatbot answers them like any other message." },
    { q: "How is this different from Instagram's own auto-replies?", a: "Instagram's built-in tools, like saved replies and FAQ prompts, send text you wrote in advance. An AI chatbot reads the actual question, finds the answer for that product, size or city, and keeps the conversation going." },
    { q: "Will it sound like a bot?", a: "It replies in short, friendly messages in your brand's tone, in the language the follower used, and it remembers what was said earlier in the chat." },
    { q: "What happens when it can't answer?", a: "It never makes something up. It tells the follower a member of your team will reply, and your team picks up the chat with the full history." },
    { q: "Can it book appointments from Instagram DMs?", a: "Yes. Turn booking on and it offers your free slots, takes a name and number, and confirms the appointment in the DM." },
    { q: "Can the same chatbot answer on WhatsApp, Facebook and my website?", a: "Yes. One assistant, trained once on your business, can answer Instagram DMs, WhatsApp, Facebook Messenger and your website chat." },
  ],
  final: { h2: "Answer every Instagram DM, automatically", sub: "Enter your website and chat with your own assistant in minutes. Then we'll connect it to your Instagram account." },
};

const messenger: Channel = {
  path: "/facebook-ai-chatbot",
  brand: "messenger",
  linkText: "Facebook AI chatbot",
  title: "Facebook AI Chatbot for Messenger: Try It Free | FreeSERP",
  description:
    "A Facebook Messenger AI chatbot that learns your website, answers your Page's messages and ad clicks 24/7, books appointments and hands over to you.",
  keywords: [
    "facebook ai chatbot", "facebook messenger chatbot", "messenger chatbot", "facebook chatbot for business", "messenger ai chatbot",
    "facebook page chatbot", "facebook messenger bot", "facebook auto reply", "ai chatbot for facebook",
  ],
  tag: "Facebook AI chatbot",
  h1: "Facebook Messenger AI chatbot for your Page",
  intro:
    "Every message to your Facebook Page is a customer asking for something. Our AI learns your website and answers them on Messenger in seconds, day and night, including everyone who taps your ads. Try it free on your own website first.",
  phone: {
    bar: "#fff", barText: "#050505", bg: "#fff", mine: "#0866ff", mineText: "#fff", theirs: "#f0f0f0", status: "Typically replies instantly",
    chat: [
      ["visitor", "Hi, are you open on Sunday?"],
      ["agent", "Hi! Yes, we're open Sunday from 12 noon to 11 pm, and brunch runs until 4 pm."],
      ["visitor", "Table for 4 at 1 pm?"],
      ["agent", "Sure! A table for 4 this Sunday at 1 pm. What name should I put the booking under?"],
    ],
  },
  benefits: [
    { title: "Replies in seconds", text: "Every Page message and ad click gets an answer straight away." },
    { title: "Every language", text: "It replies in the language each customer writes in." },
    UNSURE,
    FREE,
  ],
  whatIs: {
    h2: "What is a Facebook Messenger AI chatbot?",
    body: [
      "A Facebook Messenger AI chatbot answers the messages people send to your Facebook Page, automatically. It works on Pages, not personal profiles. Older Messenger bots were button menus: fine for one or two questions, no help with anything else. An AI chatbot reads what the customer actually typed and replies like a member of your team.",
      "Ours learns your business from your website, plus documents and FAQs you add, so every answer about prices, hours, menus, services or delivery comes from your own information. When a customer needs a person, it hands the conversation to your team.",
      "It isn't Meta AI. Meta AI is Meta's own general assistant inside its apps. Your Messenger AI chatbot is yours: it speaks for your business, from your information, and passes chats to your team.",
    ],
    compareH3: "AI chatbot vs button-menu Messenger bot",
    cols: ["Button-menu bot", "FreeSERP AI chatbot"],
    rows: [
      ["Questions outside the menu", "“Sorry, I didn't get that”", "Answered from your website"],
      ["Building it", "Drag-and-drop flows, branch by branch", "Enter your website address"],
      ["Prices and offers", "Typed into each flow", "Read from your pages and checked"],
      ["Languages", "One flow per language", "The customer's own language"],
      ["Complaints and special requests", "Stuck in the menu", "Handed to your team with the chat"],
      ["Keeping it current", "Edit every flow by hand", "Learns changes from your website"],
    ],
  },
  useCases: {
    h2: "What a Facebook AI chatbot does for your business",
    sub: "Facebook is still where many customers find local businesses. The chatbot answers every one of them.",
    items: [
      { icon: MessageCircleQuestion, title: "Answers Page messages instantly", text: "Hours, prices, menus and directions, answered in seconds from your own website. Customers see a Page that replies straight away." },
      { icon: Megaphone, title: "Replies to Click-to-Messenger ads", text: "When someone taps “Send message” on your ad, they get an instant answer, not a wait. Paid clicks don't go cold." },
      { icon: CalendarCheck, title: "Books appointments and tables", text: "It offers your free slots, takes a name and number, and confirms the booking inside Messenger." },
      { icon: Wallet, title: "Quotes the right prices", text: "It quotes prices exactly as your website lists them, and checks every amount before it's sent." },
      { icon: Users, title: "Hands over to your team", text: "Complaints, refunds and custom quotes go to a person, with the full conversation attached." },
      { icon: Clock3, title: "Covers evenings and weekends", text: "People browse Facebook after work. Now their questions get answered then, not the next morning." },
    ],
  },
  steps: {
    h2: "How to set up a Facebook Messenger AI chatbot",
    sub: "Try it on your own website first. Connecting it to your Page takes one call with our team.",
    items: [
      SITE_STEP,
      { title: "Test it like a customer", text: "Ask it what your customers ask on Messenger and share your private link with your team. Anything it should know better, we add from your documents and FAQs." },
      { title: "Connect your Facebook Page", text: "We connect it to your Page through Meta's official Messenger tools. All you need is admin access to the Page." },
    ],
  },
  features: {
    h2: "Built for Messenger conversations that convert",
    sub: "Accurate answers, your prices, your tone, and a person whenever it matters.",
    items: [
      { title: "Never invents prices", text: "Every amount in a reply is checked against your own pages before it's sent.", badge: "Price checked against your website",
        chat: [["visitor", "How much is the family meal?"], ["agent", "The family meal for 4 is ₹1,499: two mains, two sides, naan and dessert."]] },
      { title: "Replies in their language", text: "English, Hindi or Spanish: it answers in whatever the customer writes.",
        chat: [["visitor", "¿Hacen entregas a domicilio?"], ["agent", "¡Sí! Entregamos a menos de 5 km, de 11:00 a 23:00."]] },
      { title: "Books the table", text: "It offers your free times and confirms the booking in Messenger.",
        chat: [["visitor", "Can I book a table for Friday?"], ["agent", "Of course! Friday we have 7 PM, 8 PM or 9:30 PM. How many people?"], ["visitor", "8 PM, for 6"], ["agent", "Booked: Friday, 8 PM, table for 6."]] },
      { title: "Hands over when it matters", text: "Refunds, complaints and custom quotes go to your team with the whole chat.", badge: "Handed over to your team",
        chat: [["visitor", "I was charged twice for my order."], ["agent", "Sorry about that! I've passed this to our team, and someone will sort it out here shortly."]] },
    ],
  },
  rules: {
    h2: "Facebook Messenger bot rules, explained",
    sub: "What you need to connect an AI chatbot to your Page, and the rules Meta sets for automated messages. We handle the setup with you.",
    items: [
      { title: "A Facebook Page", text: "Messenger chatbots work on Facebook Pages, not personal profiles. You need full control (admin access) of the Page to connect one." },
      { title: "The 24-hour messaging window", text: "Meta lets your Page reply freely within 24 hours of a customer's last message. The AI chatbot replies in seconds, well inside that window." },
      { title: "Messages after 24 hours", text: "After 24 hours, Pages can only send the messages Meta allows, such as a person on your team following up within 7 days. Bots can't send unsolicited promotions." },
      { title: "Click-to-Messenger ads", text: "Ads with a “Send message” button open a Messenger chat with your Page. The chatbot answers those chats like any other, so every paid click gets a reply." },
      { title: "Meta AI isn't your chatbot", text: "Meta AI is Meta's general assistant. It doesn't speak for your business. Your chatbot does, from what it learned on your website." },
      { title: "Chat on your website", text: "Facebook retired its Messenger chat plugin for websites in 2024. For chat on your own website, the same AI assistant goes on with one line of code.",
        link: { href: "/ai-chat", text: "Website AI chatbot" } },
    ],
  },
  industries: {
    h2: "Facebook AI chatbot examples by industry",
    sub: "The kind of Messenger questions it answers, from each business's own website.",
    items: [
      { name: "Restaurants", q: "Do you have vegan options?", a: "Yes! Our vegan menu has 8 dishes, including the jackfruit biryani. Shall I book you a table?" },
      { name: "Real estate", q: "Is the 2BHK in Baner still available?", a: "Yes, it's ₹78 lakh and ready to move in. Would you like a site visit this weekend?" },
      { name: "Office rental", q: "Do you have day passes?", a: "Yes, a day pass is ₹599 and includes Wi-Fi, tea and coffee. We're open 8 am to 10 pm." },
      { name: "Home services", q: "Do you service ACs in Andheri?", a: "Yes, AC servicing in Andheri is ₹599 per unit. We have slots tomorrow from 10 am." },
      { name: "Education and coaching", q: "When does the next batch start?", a: "The next weekend batch starts on 6 January: Saturdays and Sundays, 10 am to 1 pm." },
      { name: "Car service centres", q: "How much is a full car service?", a: "A full service for hatchbacks starts at ₹4,499, with free pickup and drop." },
    ],
  },
  faq: [
    { q: "What is a Facebook AI chatbot?", a: "It's an AI assistant connected to your Facebook Page's Messenger inbox. It reads each message, understands the question, and replies on its own using what it learned from your website, documents and FAQs. When a person is needed, it hands over to your team." },
    { q: "Can I add a chatbot to my personal Facebook profile?", a: "No. Messenger chatbots work only on Facebook Pages. If you sell or take bookings from a personal profile, create a free Page for your business first." },
    { q: "Is the Messenger chatbot free?", a: "The demo is free: enter your website and chat with your own AI assistant, with no sign-up and no credit card. To connect it to your Page, our team will walk you through the options." },
    { q: "Is a Messenger chatbot the same as Meta AI?", a: "No. Meta AI is Meta's general assistant inside its apps. Your Messenger AI chatbot answers for your business only, from your own information, and hands chats to your team." },
    { q: "Does it reply to people who click my ads?", a: "Yes. Click-to-Messenger ads open a chat with your Page, and the chatbot answers those conversations instantly, so paid clicks don't wait for a reply." },
    { q: "How long can my Page reply to a customer on Messenger?", a: "Pages can reply freely for 24 hours after a customer's last message, and the chatbot replies in seconds. After 24 hours, Meta allows only certain messages, such as a person on your team following up within 7 days." },
    { q: "What happens when it can't answer?", a: "It never makes something up. It tells the customer a member of your team will reply, and your team picks up the chat with the full history." },
    { q: "Which languages does it speak?", a: "It replies in the language each customer writes in, from English and Hindi to Spanish, Arabic and many more." },
    { q: "Can I still reply to messages myself?", a: "Yes. Your team can read and answer any conversation. The chatbot handles routine questions and passes on anything that needs a person." },
    { q: "Can the same chatbot answer on Instagram, WhatsApp and my website?", a: "Yes. One assistant, trained once on your business, can answer Facebook Messenger, Instagram DMs, WhatsApp and your website chat." },
  ],
  final: { h2: "Answer every Facebook message, automatically", sub: "Enter your website and chat with your own assistant in minutes. Then we'll connect it to your Facebook Page." },
};

/** Keyed by the brand mark each page shows. */
export const CHANNELS = { whatsapp, instagram, messenger } satisfies Record<string, Channel>;
