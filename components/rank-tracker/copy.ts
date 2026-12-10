// Every word on /rank-tracker, in English, Spanish and Brazilian Portuguese.
//
// Spanish and Portuguese exist because the page already gets search traffic for
// "rank tracker gratis" / "grátis": those pages lead with that word. Images and
// layout are shared; only the words change. The structured data (FAQPage etc.)
// is built from this same copy, so the markup always matches what is visible.

import type { SerpFormLabels } from "@/components/serp-checker/SerpForm";
import type { SampleReportCopy } from "@/components/landing/SampleReport";
import { STEPS } from "@/components/serp-checker/data";
import { USE_CASES, WHY_CALLOUTS } from "./data";
import { FREE_PLAN } from "@/components/site/freePlan";
import { plainText } from "@/components/site/RichText";

export type Lang = "en" | "es" | "pt";
export const LANGS: Lang[] = ["en", "es", "pt"];

const SITE = "https://freeserp.com";
export const PATHS: Record<Lang, string> = { en: "/rank-tracker", es: "/es/rank-tracker", pt: "/pt/rank-tracker" };
export const pageUrl = (lang: Lang) => `${SITE}${PATHS[lang]}`;
/** hreflang codes: the Portuguese copy is Brazilian. */
export const HREFLANG: Record<Lang, string> = { en: "en", es: "es", pt: "pt-BR" };
export const LANG_NAMES: Record<Lang, string> = { en: "English", es: "Español", pt: "Português" };

type Item = { title: string; desc: string; alt: string };

export interface RankTrackerCopy {
  meta: { title: string; description: string; keywords: string };
  /** `cta` is the main action (sign up and start tracking); the form below it is the quick try, headed `tryLabel`. */
  hero: { h1: string; sub: string; cta: string; tryLabel: string; reportButton: string; languages: string };
  form: Partial<SerpFormLabels>;
  submitLabel: string;
  demo: { title: string; sub: string };
  steps: { title: string; sub: string; items: { label: string; title: string; alt: string }[] };
  why: { title: string; p1: string; p2: string; note: string; items: Item[] };
  useCases: { title: string; sub: string; items: Item[] };
  sampleReport: SampleReportCopy;
  /** What daily tracking records, plus Google vs Bing. English only for now. */
  serpTracking?: {
    title: string;
    intro: string;
    items: { title: string; text: string }[];
    bing: { title: string; text: string };
  };
  faq: { tag: string; title: string; intro: string; items: { q: string; a: string }[] };
  /** `signup` is the primary button, `check` the secondary. */
  cta: { badge: string; title: string; text: string; check: string; signup: string };
  /** App path for "Sign up free" (the app has /es; it has no Portuguese, so pt uses English). */
  signupPath: string;
  /** Where "Check my rankings" goes: English keeps /serp-checker, the others stay on their page. */
  checkHref: string;
  schema: {
    home: string;
    breadcrumb: string;
    appName: string;
    appDescription: string;
    offer: string;
    features: string[];
    howToName: string;
    howToDescription: string;
    howToSteps: { name: string; text: string }[];
  };
}

const EN: RankTrackerCopy = {
  meta: {
    title: "Free Rank Tracker: Daily SERP Tracking, History & Alerts | FreeSERP",
    description:
      "Track Google and Bing keyword rankings daily in 69 countries, by city and device. Position history, SERP features, competitor positions and drop alerts. Free plan, no card.",
    keywords:
      "rank tracker, free rank tracker, keyword rank tracker, keyword position tracking, Google rank tracker, local rank tracker, mobile rank tracker, competitor rank tracking, SERP feature tracking, ranking history",
  },
  hero: {
    h1: "Free Rank Tracker: Daily Keyword Tracking With History and Alerts",
    sub: "Monitor where your site ranks on Google for every keyword that matters — by country, city and device — with daily position history, SERP features and competitor positions in one place. One-off checks need no signup and no credit card.",
    cta: "Start tracking free →",
    tryLabel: "Try one keyword now",
    reportButton: "View sample report",
    languages: "Also in",
  },
  form: {},
  submitLabel: "Check Rankings →",
  demo: { title: "Click a keyword, see its history", sub: "An interactive example of the results screen. Click, toggle and drag — it works like the real tool." },
  steps: {
    title: "How The Free Rank Tracker Works",
    sub: "Add your domain once, set the country, city and device, and the rank tracker re-checks every keyword with a clean, depersonalized query — so your position history reflects what real searchers see.",
    items: STEPS.map((s) => ({ label: s.label, title: s.title, alt: s.alt })),
  },
  why: {
    title: "What is rank tracking, and why monitor it?",
    p1: "Rank tracking means recording the position your pages hold in Google for each target keyword, again and again, so you can see the trend instead of a single moment. Checking by hand in your own browser cannot do that reliably — Google tailors results to your location, history, account and device, so the position you see is rarely the one your customers see.",
    p2: "A rank tracker runs a clean, depersonalized query from the location and device you choose, records your spot in the top 100, and keeps every result. Over weeks, that history shows whether a content update worked, when an algorithm update hit, and which competitors are climbing past you — long before the change shows up as lost traffic.",
    note: "Only need to [check a single keyword once](/website-ranking-checker) or [see the live Google results for a keyword](/serp-checker)? Those tools are free. To watch positions move over time, save the keyword to a tracking project.",
    items: WHY_CALLOUTS.map((c) => ({
      title: c.title,
      desc:
        c.title === "Local Tracking by Country and City"
          ? `${c.desc} For map-pack positions, use the [Google Maps rank tracker](/google-maps-rank-tracker).`
          : c.desc,
      alt: c.alt ?? "",
    })),
  },
  useCases: {
    title: "Who tracks rankings with this free Rank Tracker?",
    sub: "Anyone who needs to know whether their search visibility is growing or slipping — without paying for an enterprise suite they will barely use.",
    items: USE_CASES.map((u) => ({ title: u.title, desc: u.desc, alt: u.alt ?? "" })),
  },
  sampleReport: {
    eyebrow: "Report",
    title: "See the rank report you'll get",
    description:
      "Open the full rank tracking report FreeSERP generates for a project — the same sections and columns as yours, filled with example data.",
    points: [
      "Keywords, ranked, top 3, top 10 and average position",
      "Top gainers and losers over 7 days",
      "Every keyword with its 1d, 7d and 30d change",
      "SERP features for each keyword",
    ],
    view: "View report",
    download: "Download",
    note: "Example data — opens in a new tab. The report, its PDF and email digests needs a paid plan.",
  },
  serpTracking: {
    title: "SERP tracking: what a daily SERP tracker records",
    intro:
      "A one-off check tells you where you stand today. A daily SERP tracker re-runs the same search every day and keeps everything it saw, so you can see what changed and when.",
    items: [
      { title: "Scheduled daily checks", text: "Every tracked keyword is checked automatically each day, without you clicking anything. Scheduled checks come with paid plans, from $9/month." },
      { title: "Position history", text: "Each day's position in the top 100 is stored, so you can read the trend over weeks instead of a single snapshot." },
      { title: "Ranking URL changes", text: "The tracker records which of your pages ranks each day, so you notice when Google swaps one page for another." },
      { title: "SERP features", text: "Featured snippets, People Also Ask, local packs and videos are logged per keyword, because a new feature above you can cut clicks even when your position holds." },
      { title: "Competitor positions", text: "See the competitors ranking around you for each keyword and how their positions move against yours." },
      { title: "Drop alerts", text: "Get an email when a keyword moves sharply or drops off page 1, so a slide never goes unnoticed for weeks." },
    ],
    bing: {
      title: "Google and Bing, tracked separately",
      text: "Google and Bing build their own results, so one keyword can rank very differently on each. FreeSERP checks every keyword on each engine separately, with its own position history, so the free rank tracker doubles as a Bing rank tracker when Bing traffic matters to you. Bing tracking comes with paid plans.",
    },
  },
  faq: {
    tag: "Common Questions",
    title: "Frequently asked questions",
    intro:
      "What rank tracking is, how to track local, mobile and competitor rankings, and how the tracker works. Still stuck? Email support@freeserp.com.",
    items: [
      {
        q: "What is rank tracking?",
        a: "Rank tracking is monitoring the positions your pages hold in Google's organic results for the keywords you care about, checked repeatedly over time. A good rank tracker records each position by country, city and device, notes which URL is ranking and which SERP features appear, and keeps a history so you can tie movement to your own changes, competitor activity or algorithm updates.",
      },
      {
        q: "Rank tracker or SERP checker: which do I need?",
        a: "It depends on the question. For a one-off check of one keyword, use the [website ranking checker](/website-ranking-checker). To see the full Google results page for a keyword, use the [SERP checker](/serp-checker). For daily position monitoring with history and alerts, use this rank tracker.",
      },
      {
        q: "Is the rank tracker really free?",
        a: `Yes — the free plan gives you 100 credits a month for your first 3 months with no credit card, and five credits check one keyword, so that is 20 rank checks a month. When you need more, plans start at $9/month and unlock the rest of FreeSERP — site audits, local map grid scans, keyword research and competitor analysis, all on the same balance. The free plan has ${FREE_PLAN.projects} project with up to ${FREE_PLAN.keywordsPerProject} keywords and up to ${FREE_PLAN.checksPerDay} manual checks a day; paid plans add more projects, unlimited keywords and scheduled daily checks.`,
      },
      {
        q: "How accurate is the rank tracking data?",
        a: "The rank tracker pulls live, depersonalized search results from a clean IP in the location you select. We do not estimate or extrapolate rankings. Every position is a real query the tracker ran at the time of the check.",
      },
      {
        q: "How do I track local keyword rankings?",
        a: "One-off checks run at the country level — choose the market from the location dropdown. For local SEO, create a tracking project and set its location to the city you serve; every check for that project then reflects what searchers in that city see. Use a separate project per location if you serve several cities.",
      },
      {
        q: "Why are my mobile and desktop rankings different?",
        a: "Google builds separate results pages for each device, and mobile pages often show more SERP features and local results above the organic listings. That means the same keyword can sit a few positions apart on mobile and desktop. Toggle the Device button before each check, and track both for any keyword with meaningful mobile traffic.",
      },
      {
        q: "Does the rank tracker show SERP features?",
        a: "Yes. Tracked keywords show which SERP features appear on the results page — such as featured snippets, People Also Ask boxes, local packs or videos — alongside your position and ranking URL. A new feature appearing above you can cut clicks even when your position number does not change, so it is worth watching.",
      },
      {
        q: "How do I track my competitors' rankings?",
        a: "Enter a competitor's domain instead of yours and run the same check — the rank tracker treats any domain the same way. For a fuller picture, use Competitor Analysis (on any paid plan) to compare their ranking profile against yours and find the keywords they hold that you do not.",
      },
      {
        q: "How often should I track my rankings?",
        a: "For active SEO work, track your priority keywords daily and review the rest weekly. Rankings shift with algorithm updates, competitor changes and your own content edits, and checking once a month hides what actually happened. Tracking projects can run checks automatically on a schedule and alert you when a keyword moves sharply or drops off page 1.",
      },
      {
        q: "Can I build and share ranking reports?",
        a: "Yes. Export tracked rankings to PDF or CSV, or share a read-only link that a client or manager can open without a FreeSERP account. The link stays live, so it always shows the latest positions rather than a stale screenshot.",
      },
      {
        q: "Do you store my rank tracking data?",
        a: "We store the keywords and domains you save to rank tracking projects. We do not sell data, run ads against your usage, or share with third parties. Anonymous one-off rank checks are not logged to your account.",
      },
    ],
  },
  cta: {
    badge: "Get Started",
    title: "Start tracking your rankings",
    text: "Check any keyword free in under 10 seconds, then save it to a project and let the rank tracker watch your positions, competitors and SERP features every day.",
    check: "Check one keyword first",
    signup: "Start tracking my rankings →",
  },
  signupPath: "/signup",
  checkHref: "/serp-checker",
  schema: {
    home: "Home",
    breadcrumb: "Free Rank Tracker",
    appName: "FreeSERP Free Rank Tracker",
    appDescription:
      "Free rank tracker for monitoring Google keyword positions over time. Track rankings by country, city and device, follow SERP features and competitors, and keep a position history with rank-change alerts.",
    offer: "100 free credits a month for your first 3 months. No credit card required.",
    features: [
      "Depersonalized keyword position checks",
      "Country-level checks and city-level tracking projects",
      "Separate mobile and desktop rank tracking",
      "Top 100 positions with ranking URL",
      "SERP feature tracking",
      "Competitor domain rank tracking",
      "Scheduled automatic rank checks with position history",
      "Rank-change alerts",
      "PDF and CSV export and shareable report links",
      "No signup required for one-off checks",
    ],
    howToName: "How to track keyword rankings with the free rank tracker",
    howToDescription: "Set up ongoing keyword position tracking for any domain with the FreeSERP free rank tracker.",
    howToSteps: [
      { name: "Create a project for your domain", text: "Add the domain you want to track and set its target country, city and device so every check reflects the market you care about." },
      { name: "Add the keywords to track", text: "Add the keywords that bring in customers. The tracker records each keyword's position in the top 100, the ranking URL and the SERP features on the page." },
      { name: "Watch positions move over time", text: "Let the tracker re-check your keywords on a schedule, review the position history, and turn on alerts for sharp moves or page-1 drops." },
      { name: "Track competitors who outrank you", text: "Run the same checks on competitor domains to see where they rank, how far above you they sit, and which keywords they hold." },
      { name: "Run a one-off check anytime", text: "Enter any domain and keyword, pick a country and device, and click Check Rankings for an instant, depersonalized position check." },
    ],
  },
};

const ES: RankTrackerCopy = {
  meta: {
    title: "Rank Tracker Gratis — Seguimiento de posiciones en Google | FreeSERP",
    description:
      "Sigue tus posiciones en Google cada día con el rank tracker gratis de FreeSERP. Controla cambios de posición, rendimiento de palabras clave y visibilidad.",
    keywords:
      "rank tracker gratis, rank tracker, seguimiento de posiciones gratis, rastreador de posiciones, posicionamiento en Google gratis, comprobar posición en Google, seguimiento de keywords, rank tracker local, posiciones de la competencia",
  },
  hero: {
    h1: "Rank Tracker gratis",
    sub: "Mira en qué posición de Google está tu web para cada palabra clave que te importa — por país, ciudad y dispositivo — con historial diario, funciones de la SERP y posiciones de tus competidores en un solo lugar. Las comprobaciones puntuales no necesitan registro ni tarjeta.",
    cta: "Empieza a hacer seguimiento gratis →",
    tryLabel: "Prueba una palabra clave ahora",
    reportButton: "Ver informe de ejemplo",
    languages: "También en",
  },
  form: {
    website: "Tu web",
    websitePlaceholder: "p. ej. ejemplo.com",
    keyword: "Palabra clave",
    keywordPlaceholder: "p. ej. dentista en Madrid",
    keywordHint: "Lo que tus clientes escriben en Google para encontrarte.",
    keywordIsUrl: "Eso es una web. Ponla en «Tu web» y aquí escribe lo que la gente busca, p. ej. «dentista en Madrid».",
    websiteRequired: "Escribe tu web, p. ej. ejemplo.com.",
    keywordRequired: "Escribe una palabra clave, p. ej. «dentista en Madrid».",
    country: "País",
    device: "Dispositivo",
    desktop: "Ordenador",
    mobile: "Móvil",
    checking: "Comprobando…",
    sitTight: "Un momento — comprobando «{keyword}»… puede tardar unos 20–30 segundos.",
  },
  submitLabel: "Comprobar posiciones →",
  demo: { title: "Haz clic en una palabra clave y mira su historial", sub: "Un ejemplo interactivo de la pantalla de resultados. Haz clic, cambia y arrastra — funciona como la herramienta real." },
  steps: {
    title: "Cómo funciona el rank tracker gratis",
    sub: "Añade tu dominio una vez, elige país, ciudad y dispositivo, y el rank tracker vuelve a comprobar cada palabra clave con una búsqueda limpia y sin personalizar — así tu historial refleja lo que ven tus clientes de verdad.",
    items: [
      { label: "Crear proyecto", title: "Crea un proyecto para el dominio que quieres seguir", alt: "FreeSERP paso 1 — crear un proyecto para seguir las posiciones de un dominio en Google" },
      { label: "Seguir palabras clave", title: "Mira tus palabras clave posicionadas, cada día", alt: "FreeSERP paso 2 — tabla de palabras clave con posiciones, cambios, volumen y funciones de la SERP" },
      { label: "Espiar a la competencia", title: "Espía a los competidores que te superan", alt: "FreeSERP paso 3 — panel de competidores con palabras clave compartidas y huecos de contenido" },
      { label: "Comprobación puntual", title: "Haz una comprobación de la SERP cuando quieras", alt: "FreeSERP paso 4 — comprobador de SERP con dominio, palabra clave, país y dispositivo" },
      { label: "Detectar cambios", title: "Detecta cada cambio antes que tu cliente", alt: "FreeSERP paso 5 — últimos movimientos con las mayores subidas y bajadas en 24 horas" },
    ],
  },
  why: {
    title: "¿Qué es el seguimiento de posiciones y por qué hacerlo?",
    p1: "Hacer seguimiento de posiciones es registrar, una y otra vez, el puesto que ocupan tus páginas en Google para cada palabra clave, para ver la tendencia y no solo un momento. Comprobarlo a mano en tu propio navegador no sirve: Google adapta los resultados a tu ubicación, historial, cuenta y dispositivo, así que la posición que ves casi nunca es la que ven tus clientes.",
    p2: "Un rank tracker hace una búsqueda limpia y sin personalizar desde la ubicación y el dispositivo que elijas, registra tu puesto en el top 100 y guarda cada resultado. Con las semanas, ese historial muestra si una mejora de contenido funcionó, cuándo llegó una actualización del algoritmo y qué competidores te están adelantando — mucho antes de que lo notes como tráfico perdido.",
    note: "Haz arriba una comprobación gratis para ver tu posición real hoy y guarda la palabra clave en un proyecto para seguirla en el tiempo.",
    items: [
      { title: "Posiciones sin personalizar", desc: "Tu historial y tu cuenta de Google suben tus páginas, así que cada búsqueda manual te favorece. El rank tracker busca desde un servidor limpio y neutral, y la posición que guarda es la que vería alguien que busca por primera vez.", alt: "rank tracker gratis — posiciones sin personalizar, sin el sesgo del navegador" },
      { title: "Seguimiento local por país y ciudad", desc: "La misma palabra clave puede estar en la página 1 en un mercado y en la 3 en otro. Haz comprobaciones puntuales en cualquier país disponible y configura un proyecto en una ciudad concreta para seguir las posiciones locales donde buscan tus clientes.", alt: "rank tracker gratis — seguimiento local por país y ciudad" },
      { title: "Ordenador y móvil, por separado", desc: "Google crea una página de resultados distinta para móvil y para ordenador, así que una palabra clave puede tener dos posiciones diferentes. Seguir ambas te muestra qué dispositivo te está costando clics.", alt: "rank tracker gratis — seguimiento separado en móvil y ordenador" },
      { title: "Top 100 y funciones de la SERP", desc: "Comprobar a mano se queda en la página 1. El tracker registra dónde estás en el top 100, qué URL posiciona y qué funciones de la SERP aparecen, para que sepas cuánto te falta y contra qué compites.", alt: "rank tracker gratis — top 100, URL que posiciona y funciones de la SERP" },
      { title: "Historial y alertas", desc: "Una comprobación es una foto; el seguimiento es una tendencia. Los proyectos guardan el historial de cada palabra clave y te avisan cuando una sube o baja mucho o sale de la página 1, para que una caída no pase semanas sin que la veas.", alt: "rank tracker gratis — historial de posiciones y alertas de cambios" },
    ],
  },
  useCases: {
    title: "¿Quién usa este rank tracker gratis?",
    sub: "Cualquiera que necesite saber si su visibilidad en Google crece o cae — sin pagar una suite empresarial que apenas va a usar.",
    items: [
      { title: "SEOs y freelancers", desc: "Lleva el registro de todas las palabras clave de tus clientes sin pagar una suite empresarial. Exporta las posiciones en PDF o CSV y pégalas directamente en tu informe mensual, con los cambios ya calculados.", alt: "rank tracker gratis — para SEOs y freelancers" },
      { title: "Dueños de pequeños negocios", desc: "Vigila las pocas búsquedas que te traen clientes y mira si suben o bajan cada semana. Sin configuraciones complicadas — solo tu posición real, no la inflada que te enseña tu navegador.", alt: "rank tracker gratis — para pequeños negocios" },
      { title: "Agencias con muchas webs", desc: "Dale a cada cliente su propio proyecto con su país, ciudad y dispositivo. Saca una foto de posiciones en segundos durante una llamada comercial y comparte un enlace de solo lectura cuando empiece el contrato.", alt: "rank tracker gratis — para agencias con varios clientes" },
      { title: "Negocios locales y con varias sedes", desc: "Las posiciones de búsquedas tipo «cerca de mí» cambian de una ciudad a otra. Sigue las palabras clave de cada sede en el mercado donde trabaja y verás qué local gana y cuál necesita trabajo.", alt: "rank tracker gratis — seguimiento local para negocios con varias sedes" },
      { title: "Equipos de contenido", desc: "Comprueba si un artículo nuevo, una actualización o una reescritura de verdad movió algo. El historial muestra el antes y el después de cada palabra clave, y la URL que posiciona indica qué página prefiere Google.", alt: "rank tracker gratis — para equipos de contenido" },
      { title: "Equipos de SEO internos", desc: "Sigue tus palabras clave junto a los competidores que te ganan, detecta pronto los cambios en la SERP y descubre las caídas tras una actualización del algoritmo antes de que se noten en el tráfico.", alt: "rank tracker gratis — para equipos de SEO que vigilan a la competencia" },
    ],
  },
  sampleReport: {
    eyebrow: "Informe",
    title: "Mira el informe de posiciones que recibirás",
    description:
      "Abre el informe completo de seguimiento de posiciones que FreeSERP genera para un proyecto — las mismas secciones y columnas que el tuyo, con datos de ejemplo.",
    points: [
      "Palabras clave, posicionadas, top 3, top 10 y posición media",
      "Las que más suben y bajan en 7 días",
      "Cada palabra clave con su cambio a 1, 7 y 30 días",
      "Funciones de la SERP de cada palabra clave",
    ],
    view: "Ver informe",
    download: "Descargar",
    note: "Datos de ejemplo — se abre en una pestaña nueva. El informe, su PDF y los resúmenes por email requieren un plan de pago.",
  },
  faq: {
    tag: "Preguntas frecuentes",
    title: "Preguntas frecuentes",
    intro:
      "Qué es el seguimiento de posiciones, cómo seguir posiciones locales, en móvil y de la competencia, y cómo funciona el tracker. ¿Dudas? Escribe a support@freeserp.com.",
    items: [
      { q: "¿Qué es el seguimiento de posiciones?", a: "Es vigilar los puestos que ocupan tus páginas en los resultados orgánicos de Google para las palabras clave que te importan, comprobados una y otra vez. Un buen rank tracker guarda cada posición por país, ciudad y dispositivo, anota qué URL posiciona y qué funciones de la SERP aparecen, y conserva el historial para que relaciones los cambios con tus mejoras, la competencia o las actualizaciones del algoritmo." },
      { q: "¿Cómo compruebo la posición de una palabra clave en Google?", a: "Buscar tú mismo no es fiable — incluso en una ventana privada Google adapta los resultados a tu ubicación y dispositivo, y solo ves una página cada vez. En su lugar, escribe tu dominio y tu palabra clave en el comprobador de arriba, elige país y dispositivo y pulsa Comprobar posiciones. Verás tu posición exacta en el top 100 con una búsqueda sin personalizar. Para seguirla en el tiempo, guárdala en un proyecto." },
      { q: "¿El rank tracker es gratis de verdad?", a: `Sí — el plan gratis te da 100 créditos al mes durante tus 3 primeros meses, sin tarjeta, y cada comprobación de una palabra clave cuesta cinco créditos, así que son 20 comprobaciones al mes. Si necesitas más, los planes empiezan en 9 $/mes y desbloquean el resto de FreeSERP — auditorías web, escaneos de mapas locales, investigación de palabras clave y análisis de competidores, todo con el mismo saldo. El plan gratis incluye ${FREE_PLAN.projects} proyecto con hasta ${FREE_PLAN.keywordsPerProject} palabras clave y hasta ${FREE_PLAN.checksPerDay} comprobaciones manuales al día; los planes de pago añaden más proyectos y comprobaciones diarias automáticas.` },
      { q: "¿Qué tan precisos son los datos?", a: "El rank tracker obtiene resultados en vivo y sin personalizar desde una IP limpia en la ubicación que eliges. No estimamos ni extrapolamos posiciones: cada posición es una búsqueda real que el tracker hizo en el momento de la comprobación." },
      { q: "¿Cómo sigo las posiciones locales?", a: "Las comprobaciones puntuales son a nivel de país — elige el mercado en el desplegable. Para SEO local, crea un proyecto y pon como ubicación la ciudad donde trabajas; cada comprobación de ese proyecto reflejará lo que ven quienes buscan en esa ciudad. Usa un proyecto por ubicación si trabajas en varias ciudades." },
      { q: "¿Por qué mis posiciones en móvil y ordenador son distintas?", a: "Google crea páginas de resultados distintas para cada dispositivo, y en móvil suelen aparecer más funciones de la SERP y resultados locales por encima de los orgánicos. Por eso una misma palabra clave puede estar unos puestos más arriba o más abajo en móvil. Cambia el botón de dispositivo antes de cada comprobación y sigue ambos para las palabras clave con tráfico móvil importante." },
      { q: "¿El rank tracker muestra las funciones de la SERP?", a: "Sí. Las palabras clave seguidas muestran qué funciones aparecen en la página de resultados — fragmentos destacados, «Otras preguntas de los usuarios», packs locales o vídeos — junto a tu posición y la URL que posiciona. Una nueva función por encima de ti puede quitarte clics aunque tu número de posición no cambie, así que conviene vigilarlo." },
      { q: "¿Cómo sigo las posiciones de mis competidores?", a: "Escribe el dominio de un competidor en lugar del tuyo y haz la misma comprobación — el rank tracker trata igual cualquier dominio. Para verlo más completo, usa Análisis de competidores (en cualquier plan de pago) para comparar su perfil de posiciones con el tuyo y encontrar las palabras clave que ellos tienen y tú no." },
      { q: "¿Cada cuánto debo revisar mis posiciones?", a: "Si trabajas el SEO activamente, sigue a diario tus palabras clave prioritarias y revisa el resto cada semana. Las posiciones cambian con las actualizaciones del algoritmo, la competencia y tus propios cambios, y mirar una vez al mes oculta lo que pasó de verdad. Los proyectos pueden hacer comprobaciones automáticas y avisarte cuando una palabra clave se mueve mucho o sale de la página 1." },
      { q: "¿Puedo crear y compartir informes de posiciones?", a: "Sí. Exporta las posiciones a PDF o CSV, o comparte un enlace de solo lectura que un cliente o tu jefe puede abrir sin cuenta en FreeSERP. El enlace sigue activo, así que siempre muestra las últimas posiciones y no una captura antigua." },
      { q: "¿Guardáis mis datos de seguimiento?", a: "Guardamos las palabras clave y los dominios que añades a tus proyectos. No vendemos datos, no mostramos anuncios según tu uso ni los compartimos con terceros. Las comprobaciones puntuales anónimas no se guardan en tu cuenta." },
    ],
  },
  cta: {
    badge: "Empieza ya",
    title: "Empieza a seguir tus posiciones",
    text: "Comprueba gratis cualquier palabra clave en menos de 10 segundos, guárdala en un proyecto y deja que el rank tracker vigile cada día tus posiciones, tus competidores y las funciones de la SERP.",
    check: "Comprobar mis posiciones",
    signup: "Empieza a seguir mis posiciones →",
  },
  signupPath: "/es/signup",
  checkHref: "#check",
  schema: {
    home: "Inicio",
    breadcrumb: "Rank Tracker gratis",
    appName: "FreeSERP Rank Tracker gratis",
    appDescription:
      "Rank tracker gratis para seguir las posiciones de tus palabras clave en Google a lo largo del tiempo, por país, ciudad y dispositivo, con funciones de la SERP, competidores, historial y alertas de cambios.",
    offer: "100 créditos gratis al mes durante tus 3 primeros meses. Sin tarjeta.",
    features: [
      "Comprobaciones de posición sin personalizar",
      "Comprobaciones por país y proyectos por ciudad",
      "Seguimiento separado en móvil y ordenador",
      "Top 100 con la URL que posiciona",
      "Seguimiento de funciones de la SERP",
      "Seguimiento de dominios de la competencia",
      "Comprobaciones automáticas con historial de posiciones",
      "Alertas de cambios de posición",
      "Exportación a PDF y CSV y enlaces de informe para compartir",
      "Comprobaciones puntuales sin registro",
    ],
    howToName: "Cómo seguir tus posiciones con el rank tracker gratis",
    howToDescription: "Configura el seguimiento continuo de posiciones para cualquier dominio con el rank tracker gratis de FreeSERP.",
    howToSteps: [
      { name: "Crea un proyecto para tu dominio", text: "Añade el dominio que quieres seguir y elige su país, ciudad y dispositivo para que cada comprobación refleje tu mercado." },
      { name: "Añade las palabras clave", text: "Añade las palabras clave que te traen clientes. El tracker registra la posición de cada una en el top 100, la URL que posiciona y las funciones de la SERP." },
      { name: "Mira cómo cambian las posiciones", text: "Deja que el tracker vuelva a comprobar tus palabras clave de forma programada, revisa el historial y activa alertas para los cambios fuertes o las caídas de la página 1." },
      { name: "Sigue a los competidores que te superan", text: "Haz las mismas comprobaciones con los dominios de la competencia para ver dónde posicionan, cuánto te sacan y qué palabras clave tienen." },
      { name: "Haz una comprobación puntual cuando quieras", text: "Escribe cualquier dominio y palabra clave, elige país y dispositivo y pulsa Comprobar posiciones para ver al instante una posición sin personalizar." },
    ],
  },
};

const PT: RankTrackerCopy = {
  meta: {
    title: "Rank Tracker Grátis — Monitore suas posições no Google | FreeSERP",
    description:
      "Acompanhe suas posições no Google todos os dias com o rank tracker grátis do FreeSERP. Monitore mudanças de posição, desempenho e visibilidade.",
    keywords:
      "rank tracker grátis, rank tracker gratis, monitoramento de posições grátis, rastreador de posições, posição no Google grátis, verificar posição no Google, monitorar palavras-chave, rank tracker local, posições dos concorrentes",
  },
  hero: {
    h1: "Rank Tracker grátis",
    sub: "Veja em que posição do Google seu site está para cada palavra-chave que importa — por país, cidade e dispositivo — com histórico diário, recursos da SERP e posições dos concorrentes em um só lugar. Verificações avulsas não precisam de cadastro nem de cartão.",
    cta: "Comece a rastrear grátis →",
    tryLabel: "Teste uma palavra-chave agora",
    reportButton: "Ver relatório de exemplo",
    languages: "Também em",
  },
  form: {
    website: "Seu site",
    websitePlaceholder: "ex.: exemplo.com.br",
    keyword: "Palavra-chave",
    keywordPlaceholder: "ex.: dentista em São Paulo",
    keywordHint: "O que seus clientes digitam no Google para te encontrar.",
    keywordIsUrl: "Isso é um site. Coloque em “Seu site” e aqui digite o que as pessoas pesquisam, ex.: “dentista em São Paulo”.",
    websiteRequired: "Digite seu site, ex.: exemplo.com.br.",
    keywordRequired: "Digite uma palavra-chave, ex.: “dentista em São Paulo”.",
    country: "País",
    device: "Dispositivo",
    desktop: "Computador",
    mobile: "Celular",
    checking: "Verificando…",
    sitTight: "Só um instante — verificando “{keyword}”… pode levar uns 20–30 segundos.",
  },
  submitLabel: "Verificar posições →",
  demo: { title: "Clique numa palavra-chave e veja o histórico", sub: "Um exemplo interativo da tela de resultados. Clique, alterne e arraste — funciona como a ferramenta de verdade." },
  steps: {
    title: "Como funciona o rank tracker grátis",
    sub: "Adicione seu domínio uma vez, escolha país, cidade e dispositivo, e o rank tracker verifica cada palavra-chave de novo com uma busca limpa e sem personalização — assim seu histórico mostra o que os clientes realmente veem.",
    items: [
      { label: "Criar projeto", title: "Crie um projeto para o domínio que quer acompanhar", alt: "FreeSERP passo 1 — criando um projeto para acompanhar as posições de um domínio no Google" },
      { label: "Acompanhar palavras-chave", title: "Veja suas palavras-chave posicionadas, todos os dias", alt: "FreeSERP passo 2 — tabela de palavras-chave com posições, variações, volume e recursos da SERP" },
      { label: "Espiar concorrentes", title: "Espie os concorrentes que ficam à sua frente", alt: "FreeSERP passo 3 — painel de concorrentes com palavras-chave em comum e lacunas de conteúdo" },
      { label: "Verificação avulsa", title: "Faça uma verificação da SERP quando quiser", alt: "FreeSERP passo 4 — verificador de SERP com domínio, palavra-chave, país e dispositivo" },
      { label: "Pegar mudanças", title: "Perceba cada mudança antes do seu cliente", alt: "FreeSERP passo 5 — últimas movimentações com as maiores altas e quedas em 24 horas" },
    ],
  },
  why: {
    title: "O que é monitoramento de posições e por que fazer?",
    p1: "Monitorar posições é registrar, de novo e de novo, o lugar que suas páginas ocupam no Google para cada palavra-chave, para ver a tendência e não só um momento. Conferir na mão no seu próprio navegador não funciona: o Google adapta os resultados à sua localização, histórico, conta e dispositivo, então a posição que você vê quase nunca é a que seus clientes veem.",
    p2: "Um rank tracker faz uma busca limpa e sem personalização a partir da localização e do dispositivo que você escolher, registra sua posição no top 100 e guarda cada resultado. Com as semanas, esse histórico mostra se uma melhoria de conteúdo funcionou, quando uma atualização do algoritmo chegou e quais concorrentes estão passando você — bem antes de virar tráfego perdido.",
    note: "Faça acima uma verificação grátis para ver sua posição real hoje e salve a palavra-chave num projeto para acompanhá-la ao longo do tempo.",
    items: [
      { title: "Posições sem personalização", desc: "Seu histórico e sua conta do Google puxam suas páginas para cima, então toda busca manual te favorece. O rank tracker pesquisa de um servidor limpo e neutro, e a posição registrada é a que alguém pesquisando pela primeira vez veria.", alt: "rank tracker grátis — posições sem personalização, sem o viés do navegador" },
      { title: "Acompanhamento local por país e cidade", desc: "A mesma palavra-chave pode estar na página 1 num mercado e na 3 em outro. Faça verificações avulsas em qualquer país disponível e configure um projeto numa cidade específica para acompanhar as posições locais onde seus clientes pesquisam.", alt: "rank tracker grátis — acompanhamento local por país e cidade" },
      { title: "Computador e celular, separados", desc: "O Google monta uma página de resultados diferente para celular e para computador, então uma palavra-chave pode ter duas posições diferentes. Acompanhar as duas mostra qual dispositivo está te custando cliques.", alt: "rank tracker grátis — acompanhamento separado em celular e computador" },
      { title: "Top 100 e recursos da SERP", desc: "Conferir na mão para na página 1. O tracker registra onde você está no top 100, qual URL está posicionando e quais recursos da SERP aparecem, para você saber quanto falta subir e contra o que está competindo.", alt: "rank tracker grátis — top 100, URL que posiciona e recursos da SERP" },
      { title: "Histórico e alertas", desc: "Uma verificação é uma foto; o monitoramento é uma tendência. Os projetos guardam o histórico de cada palavra-chave e avisam quando uma sobe ou cai muito ou sai da página 1, para nenhuma queda passar semanas despercebida.", alt: "rank tracker grátis — histórico de posições e alertas de mudanças" },
    ],
  },
  useCases: {
    title: "Quem usa este rank tracker grátis?",
    sub: "Qualquer pessoa que precise saber se a visibilidade no Google está crescendo ou caindo — sem pagar por uma suíte corporativa que mal vai usar.",
    items: [
      { title: "SEOs e freelancers", desc: "Mantenha o registro de todas as palavras-chave dos seus clientes sem pagar por uma suíte corporativa. Exporte as posições em PDF ou CSV e coloque direto no relatório mensal, com as variações já calculadas.", alt: "rank tracker grátis — para SEOs e freelancers" },
      { title: "Donos de pequenas empresas", desc: "Acompanhe as poucas buscas que trazem clientes e veja se estão subindo ou caindo a cada semana. Sem configuração complicada — só sua posição real, não a inflada que seu navegador mostra.", alt: "rank tracker grátis — para pequenas empresas" },
      { title: "Agências com muitos sites", desc: "Dê a cada cliente o próprio projeto, com país, cidade e dispositivo. Tire uma foto das posições em segundos durante uma ligação comercial e compartilhe um link somente leitura quando o contrato começar.", alt: "rank tracker grátis — para agências com vários clientes" },
      { title: "Negócios locais e com várias unidades", desc: "As posições de buscas do tipo “perto de mim” mudam de cidade para cidade. Acompanhe as palavras-chave de cada unidade no mercado que ela atende e veja qual está ganhando e qual precisa de atenção.", alt: "rank tracker grátis — acompanhamento local para negócios com várias unidades" },
      { title: "Equipes de conteúdo", desc: "Veja se um artigo novo, uma atualização ou uma reescrita realmente fez diferença. O histórico mostra o antes e o depois de cada palavra-chave, e a URL que posiciona mostra qual página o Google prefere.", alt: "rank tracker grátis — para equipes de conteúdo" },
      { title: "Equipes de SEO internas", desc: "Acompanhe suas palavras-chave junto com os concorrentes que te passam, perceba cedo as mudanças na SERP e pegue as quedas depois de uma atualização do algoritmo antes que apareçam no tráfego.", alt: "rank tracker grátis — para equipes de SEO que monitoram concorrentes" },
    ],
  },
  sampleReport: {
    eyebrow: "Relatório",
    title: "Veja o relatório de posições que você vai receber",
    description:
      "Abra o relatório completo de monitoramento de posições que o FreeSERP gera para um projeto — as mesmas seções e colunas do seu, com dados de exemplo.",
    points: [
      "Palavras-chave, posicionadas, top 3, top 10 e posição média",
      "As que mais subiram e caíram em 7 dias",
      "Cada palavra-chave com a variação de 1, 7 e 30 dias",
      "Recursos da SERP de cada palavra-chave",
    ],
    view: "Ver relatório",
    download: "Baixar",
    note: "Dados de exemplo — abre numa nova aba. O relatório, o PDF e os resumos por e-mail exigem um plano pago.",
  },
  faq: {
    tag: "Perguntas frequentes",
    title: "Perguntas frequentes",
    intro:
      "O que é monitoramento de posições, como acompanhar posições locais, no celular e dos concorrentes, e como o tracker funciona. Ainda com dúvida? Escreva para support@freeserp.com.",
    items: [
      { q: "O que é monitoramento de posições?", a: "É acompanhar as posições que suas páginas ocupam nos resultados orgânicos do Google para as palavras-chave que importam, verificadas repetidamente ao longo do tempo. Um bom rank tracker registra cada posição por país, cidade e dispositivo, anota qual URL está posicionando e quais recursos da SERP aparecem, e guarda o histórico para você ligar as mudanças às suas melhorias, à concorrência ou às atualizações do algoritmo." },
      { q: "Como vejo a posição de uma palavra-chave no Google?", a: "Pesquisar você mesmo não é confiável — mesmo numa janela anônima, o Google adapta os resultados à sua localização e dispositivo, e você só vê uma página por vez. Em vez disso, digite seu domínio e a palavra-chave no verificador acima, escolha país e dispositivo e clique em Verificar posições. Você vê sua posição exata no top 100 com uma busca sem personalização. Para continuar acompanhando, salve a palavra-chave num projeto." },
      { q: "O rank tracker é grátis mesmo?", a: `Sim — o plano grátis dá 100 créditos por mês nos seus 3 primeiros meses, sem cartão, e cada verificação de uma palavra-chave custa cinco créditos, ou seja, 20 verificações por mês. Quando precisar de mais, os planos começam em US$ 9/mês e liberam o resto do FreeSERP — auditorias de site, varreduras de mapas locais, pesquisa de palavras-chave e análise de concorrentes, tudo com o mesmo saldo. O plano grátis inclui ${FREE_PLAN.projects} projeto com até ${FREE_PLAN.keywordsPerProject} palavras-chave e até ${FREE_PLAN.checksPerDay} verificações manuais por dia; os planos pagos adicionam mais projetos e verificações diárias automáticas.` },
      { q: "Os dados de posição são precisos?", a: "O rank tracker busca resultados ao vivo e sem personalização a partir de um IP limpo na localização que você escolher. Não estimamos nem extrapolamos posições: cada posição é uma busca real feita pelo tracker no momento da verificação." },
      { q: "Como acompanho posições locais?", a: "As verificações avulsas são por país — escolha o mercado no menu de localização. Para SEO local, crie um projeto e defina como localização a cidade que você atende; cada verificação desse projeto vai refletir o que as pessoas dessa cidade veem. Use um projeto por localização se atende várias cidades." },
      { q: "Por que minhas posições no celular e no computador são diferentes?", a: "O Google monta páginas de resultados separadas para cada dispositivo, e no celular costumam aparecer mais recursos da SERP e resultados locais acima dos orgânicos. Por isso a mesma palavra-chave pode ficar algumas posições acima ou abaixo no celular. Troque o botão de dispositivo antes de cada verificação e acompanhe os dois para palavras-chave com tráfego móvel relevante." },
      { q: "O rank tracker mostra os recursos da SERP?", a: "Sim. As palavras-chave acompanhadas mostram quais recursos aparecem na página de resultados — trechos em destaque, “As pessoas também perguntam”, pacotes locais ou vídeos — junto com sua posição e a URL que posiciona. Um recurso novo acima de você pode tirar cliques mesmo sem mudar o número da sua posição, então vale ficar de olho." },
      { q: "Como acompanho as posições dos meus concorrentes?", a: "Digite o domínio de um concorrente no lugar do seu e faça a mesma verificação — o rank tracker trata qualquer domínio do mesmo jeito. Para um quadro mais completo, use a Análise de concorrentes (em qualquer plano pago) para comparar o perfil de posições deles com o seu e achar as palavras-chave que eles têm e você não." },
      { q: "Com que frequência devo acompanhar minhas posições?", a: "Se você trabalha SEO ativamente, acompanhe todo dia as palavras-chave prioritárias e revise o resto toda semana. As posições mudam com as atualizações do algoritmo, a concorrência e as suas próprias mudanças, e olhar uma vez por mês esconde o que realmente aconteceu. Os projetos podem verificar automaticamente e avisar quando uma palavra-chave se move muito ou sai da página 1." },
      { q: "Posso criar e compartilhar relatórios de posições?", a: "Sim. Exporte as posições para PDF ou CSV, ou compartilhe um link somente leitura que um cliente ou gestor abre sem conta no FreeSERP. O link continua ativo, então sempre mostra as posições mais recentes, e não um print antigo." },
      { q: "Vocês guardam meus dados de monitoramento?", a: "Guardamos as palavras-chave e os domínios que você salva nos projetos. Não vendemos dados, não mostramos anúncios com base no seu uso nem compartilhamos com terceiros. Verificações avulsas anônimas não ficam registradas na sua conta." },
    ],
  },
  cta: {
    badge: "Comece agora",
    title: "Comece a acompanhar suas posições",
    text: "Verifique grátis qualquer palavra-chave em menos de 10 segundos, salve num projeto e deixe o rank tracker vigiar todo dia suas posições, seus concorrentes e os recursos da SERP.",
    check: "Verificar minhas posições",
    signup: "Comece a rastrear minhas posições →",
  },
  signupPath: "/signup",
  checkHref: "#check",
  schema: {
    home: "Início",
    breadcrumb: "Rank Tracker grátis",
    appName: "FreeSERP Rank Tracker grátis",
    appDescription:
      "Rank tracker grátis para acompanhar as posições das suas palavras-chave no Google ao longo do tempo, por país, cidade e dispositivo, com recursos da SERP, concorrentes, histórico e alertas de mudanças.",
    offer: "100 créditos grátis por mês nos seus 3 primeiros meses. Sem cartão.",
    features: [
      "Verificações de posição sem personalização",
      "Verificações por país e projetos por cidade",
      "Acompanhamento separado no celular e no computador",
      "Top 100 com a URL que posiciona",
      "Acompanhamento de recursos da SERP",
      "Acompanhamento de domínios concorrentes",
      "Verificações automáticas com histórico de posições",
      "Alertas de mudança de posição",
      "Exportação em PDF e CSV e links de relatório para compartilhar",
      "Verificações avulsas sem cadastro",
    ],
    howToName: "Como acompanhar suas posições com o rank tracker grátis",
    howToDescription: "Configure o monitoramento contínuo de posições para qualquer domínio com o rank tracker grátis do FreeSERP.",
    howToSteps: [
      { name: "Crie um projeto para o seu domínio", text: "Adicione o domínio que quer acompanhar e escolha país, cidade e dispositivo para cada verificação refletir o seu mercado." },
      { name: "Adicione as palavras-chave", text: "Adicione as palavras-chave que trazem clientes. O tracker registra a posição de cada uma no top 100, a URL que posiciona e os recursos da SERP." },
      { name: "Veja as posições mudarem", text: "Deixe o tracker verificar suas palavras-chave de forma programada, revise o histórico e ative alertas para mudanças fortes ou quedas da página 1." },
      { name: "Acompanhe os concorrentes à sua frente", text: "Faça as mesmas verificações com os domínios concorrentes para ver onde posicionam, quanto estão à frente e quais palavras-chave têm." },
      { name: "Faça uma verificação avulsa quando quiser", text: "Digite qualquer domínio e palavra-chave, escolha país e dispositivo e clique em Verificar posições para ver na hora uma posição sem personalização." },
    ],
  },
};

export const RANK_TRACKER_COPY: Record<Lang, RankTrackerCopy> = { en: EN, es: ES, pt: PT };

/** The four JSON-LD blocks for a language, built from the same copy the page shows. */
export function rankTrackerSchemas(lang: Lang) {
  const c = RANK_TRACKER_COPY[lang];
  const url = pageUrl(lang);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.schema.home, item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: c.schema.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: c.schema.appName,
      description: c.schema.appDescription,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      inLanguage: HREFLANG[lang],
      url,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: c.schema.offer },
      featureList: c.schema.features,
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: c.schema.howToName,
      description: c.schema.howToDescription,
      totalTime: "PT5M",
      step: c.schema.howToSteps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: HREFLANG[lang],
      mainEntity: c.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];
}
