"use client";
// Seasonal decorations and easter eggs, animated with anime.js. To take them down: delete this
// file, christmas.css and its import in app/globals.css, then remove every use
// (grep -rn "Christmas" app components) and `npm uninstall animejs`.
import { useEffect, useRef, type RefObject } from "react";
import { animate, createScope, stagger, svg, utils } from "animejs";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const GRINCH = "fs-grinch"; // window event: the decorations hide for GRINCH_MS, then return
const GRINCH_MS = 6000;

/** Runs `steal` when the Grinch strikes and `restore` when Christmas comes back. */
function onGrinch(steal: () => void, restore: () => void) {
  let t: ReturnType<typeof setTimeout>;
  const handler = () => {
    steal();
    clearTimeout(t);
    t = setTimeout(restore, GRINCH_MS);
  };
  addEventListener(GRINCH, handler);
  return () => {
    removeEventListener(GRINCH, handler);
    clearTimeout(t);
  };
}

// ─── Snow behind a hero ────────────────────────────────────────────────
// Three depths (far, mid, near). Laid out by index so server and client markup match.
const FLAKES = Array.from({ length: 42 }, (_, i) => {
  const layer = i % 3;
  return { left: (i * 37 + 11) % 100, size: [3, 5, 8][layer] + ((i * 7) % 3), layer, crystal: layer === 2 && i % 2 === 0 };
});
const FALL_MS = [[19000, 26000], [12000, 16000], [8000, 11000]];

function Crystal() {
  return (
    <svg viewBox="-12 -12 24 24" width="100%" height="100%">
      <g stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0-10V10M-3.5-7.5 0-4.5 3.5-7.5M-3.5 7.5 0 4.5 3.5 7.5" />
        ))}
      </g>
    </svg>
  );
}

/** Falling snow behind a hero's content: place as the first child of a position:relative hero. */
export function HeroSnow() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = root.current;
    if (!box || calm()) return;
    const scope = createScope({ root: box }).add(() => {
      const h = box.offsetHeight;
      box.querySelectorAll<HTMLElement>(".fs-flake").forEach((el, i) => {
        const { layer, crystal } = FLAKES[i];
        const fall = utils.random(FALL_MS[layer][0], FALL_MS[layer][1]);
        animate(el, { y: [-30, h + 30], duration: fall, ease: "linear", loop: true }).seek(utils.random(0, fall));
        const drift = utils.random(12, 40);
        animate(el, { x: [-drift, drift], duration: utils.random(2600, 4800), ease: "inOutSine", loop: true, alternate: true });
        if (crystal) animate(el, { rotate: 360, duration: utils.random(7000, 12000), ease: "linear", loop: true });
      });
      animate(box, { opacity: [0, 1], duration: 1600, ease: "outQuad" });
    });
    const stop = onGrinch(
      () => scope.execute(() => animate(box, { opacity: 0, duration: 700, ease: "outQuad" })),
      () => scope.execute(() => animate(box, { opacity: 1, duration: 1200, ease: "inOutQuad" })),
    );
    return () => {
      stop();
      scope.revert();
    };
  }, []);
  return (
    <div ref={root} className="fs-hero-snow" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`fs-flake fs-flake-${f.layer}${f.crystal ? " fs-flake-crystal" : ""}`}
          style={{ left: `${f.left}%`, width: f.size + (f.crystal ? 6 : 0), height: f.size + (f.crystal ? 6 : 0) }}
        >
          {f.crystal && <Crystal />}
        </span>
      ))}
    </div>
  );
}

// ─── Garland of lights draped across the top of a hero ────────────────
const SWAG = 240; // hook to hook
const SAG = 62; // bezier control y; the lowest point of a swag sits half way
const SWAGS = 10;
const BULB_COLORS = ["#ff4d5e", "#ffd166", "#3ddc84", "#6cc6ff"];
const WIRE =
  "M0 6" + Array.from({ length: SWAGS }, (_, s) => ` Q${s * SWAG + SWAG / 2} ${SAG} ${(s + 1) * SWAG} 6`).join("");
const BULBS = Array.from({ length: SWAGS }).flatMap((_, s) =>
  [0.17, 0.34, 0.5, 0.66, 0.83].map((t) => {
    const [x0, cx, x1] = [s * SWAG, s * SWAG + SWAG / 2, (s + 1) * SWAG];
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    const y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * SAG + t * t * 6;
    const slope = Math.atan2(2 * (1 - t) * (SAG - 6) + 2 * t * (6 - SAG), SWAG);
    // Hang square to the wire, eased toward straight down.
    return { x: x.toFixed(1), y: y.toFixed(1), a: ((slope * 180) / Math.PI * 0.6).toFixed(1) };
  }),
);

export function Garland() {
  const root = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const bulbs = el.querySelectorAll<SVGGElement>(".fs-bulb");
    const glows = el.querySelectorAll<SVGCircleElement>(".fs-bulb-glow");
    if (calm()) return; // lit and still
    const scope = createScope({ root: el });
    const [wire] = svg.createDrawable(el.querySelector(".fs-garland-wire")!);
    const enter = () => {
      utils.set(bulbs, { y: 0, rotate: 0 });
      animate(wire, { draw: ["0 0", "0 1"], duration: 1800, ease: "inOutQuad" });
      animate(bulbs, {
        scale: [0, 1],
        opacity: [0, 1],
        delay: stagger(32, { start: 200 }),
        duration: 1100,
        ease: "outElastic(1, .55)",
        onComplete: () => scope.execute(idle),
      });
    };
    const idle = () => {
      animate(glows, {
        opacity: { from: 0.95, to: () => utils.random(0.12, 0.45, 2) },
        duration: () => utils.random(700, 1500),
        delay: stagger(45, { from: "random" }),
        ease: "inOutSine",
        loop: true,
        alternate: true,
      });
      animate(bulbs, {
        rotate: { from: -4, to: 4 },
        duration: () => utils.random(1800, 2600),
        ease: "inOutSine",
        loop: true,
        alternate: true,
      });
    };
    // Deferred work (onComplete, the Grinch) runs through scope.execute so revert() cancels it too.
    scope.execute(enter);
    const stop = onGrinch(
      () => scope.execute(() => {
        animate(bulbs, {
          y: () => utils.random(160, 300),
          rotate: () => utils.random(-140, 140),
          opacity: 0,
          duration: 900,
          delay: stagger(16, { from: "random" }),
          ease: "inQuad",
        });
        animate(wire, { draw: "1 1", duration: 900, delay: 500, ease: "inOutQuad" });
      }),
      () => scope.execute(enter),
    );
    return () => {
      stop();
      scope.revert();
    };
  }, []);
  return (
    <svg ref={root} className="fs-garland" viewBox="0 0 2400 90" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        {BULB_COLORS.map((c, i) => (
          <radialGradient key={c} id={`fs-glow-${i}`}>
            <stop offset="0" stopColor={c} stopOpacity=".85" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      <path className="fs-garland-wire" d={WIRE} fill="none" stroke="#0e2a1a" strokeWidth="2.4" strokeLinecap="round" />
      {BULBS.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}>
          <g className="fs-bulb">
            <circle className="fs-bulb-glow" cy="12" r="14" fill={`url(#fs-glow-${i % 4})`} />
            <rect x="-2.6" y="-1" width="5.2" height="6" rx="1.2" fill="#0e2a1a" />
            <path
              d="M0 4C4.6 4 5.8 9.5 4.4 13.6 3.4 16.6 1.6 18.6 0 18.6S-3.4 16.6-4.4 13.6C-5.8 9.5-4.6 4 0 4Z"
              fill={BULB_COLORS[i % 4]}
            />
            <ellipse cx="-1.6" cy="9" rx="1.1" ry="2.4" fill="#fff" opacity=".6" />
          </g>
        </g>
      ))}
    </svg>
  );
}

// ─── Santa hat on the nav logo ─────────────────────────────────────────
export function SantaHat() {
  const root = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const hat = root.current;
    const link = hat?.closest("a");
    if (!hat || !link || calm()) return;
    const scope = createScope({ root: hat }).add(() => {
      animate(hat, { y: [-26, 0], rotate: [-50, -18], opacity: [0, 1], duration: 1400, ease: "outElastic(1, .5)" });
    });
    const wiggle = () => scope.execute(() => animate(hat, { rotate: [-18, -38, -6, -18], duration: 900, ease: "inOutSine" }));
    link.addEventListener("mouseenter", wiggle);
    const stop = onGrinch(
      () => scope.execute(() => animate(hat, { y: -70, x: 30, rotate: 160, opacity: 0, duration: 700, ease: "inBack(1.6)" })),
      () => scope.execute(() => animate(hat, { y: [-26, 0], x: 0, rotate: [-50, -18], opacity: 1, duration: 1400, ease: "outElastic(1, .5)" })),
    );
    return () => {
      link.removeEventListener("mouseenter", wiggle);
      stop();
      scope.revert();
    };
  }, []);
  return (
    <svg ref={root} className="fs-santa-hat" viewBox="0 0 32 26" aria-hidden="true">
      <path d="M3 20C5 9 15 2 24 5c4 1.5 5 5 4 8-3-3-7-3-9-1-1 3 0 6 2 8Z" fill="#d42426" />
      <rect x="1" y="18" width="22" height="7" rx="3.5" fill="#fff" />
      <circle cx="28" cy="14" r="3.5" fill="#fff" />
    </svg>
  );
}

// ─── one-off effects: DOM nodes that remove themselves ─────────────────
function node(className: string, parent: HTMLElement = document.body) {
  const el = document.createElement("div");
  el.className = className;
  el.setAttribute("aria-hidden", "true");
  parent.append(el);
  return el;
}

function toast(icon: string, text: string) {
  document.querySelector(".fs-xmas-toast")?.remove();
  const el = node("fs-xmas-toast");
  el.removeAttribute("aria-hidden");
  el.setAttribute("role", "status");
  const i = document.createElement("span");
  i.className = "fs-xmas-toast-icon";
  i.textContent = icon;
  el.append(i, text);
  // Exit chained on the entrance: a second animation on the same properties would replace it.
  animate(el, {
    y: [-18, 0],
    opacity: [0, 1],
    scale: [0.94, 1],
    duration: 700,
    ease: "outElastic(1, .7)",
    onComplete: () =>
      animate(el, { y: -10, opacity: 0, duration: 350, delay: 2900, ease: "inQuad", onComplete: () => el.remove() }),
  });
}

const SLEIGH_SVG = `<svg viewBox="0 0 240 70" width="240" height="70">
  <g fill="#fff" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
    <path d="M50 54Q85 50 120 36T182 24" fill="none" stroke-width="1" opacity=".8"/>
    <g transform="translate(4 44)">
      <circle cx="7" cy="-4" r="6" stroke="none"/>
      <path d="M10 2C10-5 19-5 19 2Z" stroke="none"/>
      <circle cx="14.5" cy="-7" r="3.6" stroke="none"/>
      <path d="M11.5-9.5 16-17l4 7Z" stroke="none"/>
      <path d="M4 17C2 9 4 2 10 2h6c2 6 10 8 24 8 6 0 8 3 6 7Z" stroke="none"/>
      <path d="M10 22V17M34 22V17M0 22h44c8 0 10-8 4-10" fill="none" stroke-width="2"/>
    </g>
    <g id="fs-deer" transform="translate(120 34)">
      <ellipse rx="13" ry="5.5" stroke="none"/>
      <path d="M9-2c4-4 6-8 8-10h5c2 0 3 2 1 3l-4 1c-2 2-5 6-8 10Z" stroke="none"/>
      <path d="M17-12l-3-8m1 3-4-2m4 1.5 3-4.5m1 8 1-8m0 4 4-2M9 3l8 4 4-1M7 3l7 6h4M-9 3l-8 3-5-1M-11 2h-8l-4-2M-13-1l-3-3" fill="none" stroke-width="2"/>
    </g>
    <use href="#fs-deer" transform="translate(60 -10)"/>
  </g>
</svg>`;

function flySleigh() {
  if (calm() || document.querySelector(".fs-sleigh")) return;
  const el = node("fs-sleigh");
  el.innerHTML = SLEIGH_SVG;
  const w = innerWidth;
  let last = 0;
  animate(el, {
    x: [-260, w + 40],
    y: [130, 64, 96],
    rotate: [-8, 2, -6],
    duration: Math.max(5200, w * 4.2),
    ease: "linear",
    onUpdate: (a) => {
      if (a.currentTime - last < 45) return;
      last = a.currentTime;
      const r = el.getBoundingClientRect();
      const s = node("fs-spark");
      utils.set(s, { left: r.left + 8 + utils.random(-4, 4), top: r.top + r.height * 0.72 + utils.random(-6, 6) });
      animate(s, {
        y: utils.random(14, 40),
        scale: [1, 0],
        opacity: [1, 0],
        duration: utils.random(700, 1100),
        ease: "outQuad",
        onComplete: () => s.remove(),
      });
    },
    onComplete: () => el.remove(),
  });
}

const CONFETTI = ["#ff4d5e", "#ffd166", "#3ddc84", "#6cc6ff", "#ffffff", "#c8102e"];

function confetti(x: number, y: number) {
  if (calm()) return;
  const layer = node("fs-confetti");
  utils.set(layer, { left: x, top: y });
  const bits = Array.from({ length: 70 }, (_, i) => {
    const b = node(`fs-confetti-bit${i % 3 === 0 ? " is-round" : ""}`, layer);
    b.style.background = CONFETTI[i % CONFETTI.length];
    return b;
  });
  animate(bits, {
    x: () => utils.random(-300, 300),
    y: [
      { to: () => utils.random(-200, -60), duration: 650, ease: "outCubic" },
      { to: () => utils.random(220, 440), duration: 1500, ease: "inQuad" },
    ],
    rotate: () => utils.random(-540, 540),
    rotateX: () => utils.random(360, 1440),
    opacity: [{ to: 1, duration: 1500 }, { to: 0, duration: 650 }],
    delay: stagger(4, { from: "random" }),
    onComplete: () => layer.remove(),
  });
}

/** The SERP checker calls this when a check's results land; `from` is where the confetti pops. */
export function celebrate(text: string, from?: Element | null) {
  toast("🎁", text);
  // after the report has scrolled into view; pop from inside it, clear of the nav
  setTimeout(() => {
    const r = from?.getBoundingClientRect();
    const y = Math.min(Math.max((r?.top ?? 0) + 140, 180), innerHeight * 0.55);
    confetti(r ? r.left + r.width / 2 : innerWidth / 2, y);
  }, 650);
}

function blizzard() {
  toast("❄️", "Let it snow!");
  if (calm()) return;
  const layer = node("fs-blizzard");
  const h = innerHeight;
  const flakes = Array.from({ length: 170 }, () => {
    const f = node("fs-blizzard-flake", layer);
    const s = utils.random(3, 9);
    utils.set(f, { left: `${utils.random(-20, 100)}%`, width: s, height: s, opacity: utils.random(0.5, 1, 2) });
    return f;
  });
  animate(flakes, {
    y: [-20, h + 20],
    x: () => utils.random(120, 320),
    duration: () => utils.random(1300, 2400),
    delay: stagger(14, { from: "random" }),
    ease: "linear",
    loop: 2,
  });
  animate(layer, { opacity: 0, duration: 900, delay: 7500, onComplete: () => layer.remove() });
}

function grinch() {
  if (document.documentElement.dataset.grinch) return;
  document.documentElement.dataset.grinch = "1";
  dispatchEvent(new Event(GRINCH));
  toast("💚", "The Grinch stole Christmas!");
  setTimeout(() => {
    delete document.documentElement.dataset.grinch;
    toast("🎄", "Christmas is back.");
  }, GRINCH_MS);
}

// Typed anywhere on the site, including the SERP checker's keyword box.
const WORDS: [string, () => void][] = [
  ["letitsnow", blizzard],
  ["grinch", grinch],
  ["hohoho", () => (flySleigh(), toast("🎅", "Ho ho ho! Merry Christmas from FreeSERP."))],
  ["santa", flySleigh],
  ["rudolph", flySleigh],
  ["reindeer", flySleigh],
  ["christmas", flySleigh],
];
const KONAMI = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a";

export function ChristmasEggs() {
  useEffect(() => {
    console.log(
      "%c🎄 Merry Christmas from FreeSERP! Psst… type “letitsnow”, “hohoho” or “grinch” anywhere on the page.",
      "font-size:14px;font-weight:600;color:#c8102e",
    );
    let typed = "";
    let keys: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      keys = [...keys, e.key].slice(-10);
      if (keys.join(" ") === KONAMI) {
        keys = [];
        blizzard();
        return;
      }
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-12);
      const hit = WORDS.find(([w]) => typed.endsWith(w));
      if (hit) {
        typed = "";
        hit[1]();
      }
    };
    addEventListener("keydown", onKey);

    // One ambient fly-by per visit.
    let flyBy: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem("fs-sleigh")) {
        sessionStorage.setItem("fs-sleigh", "1");
        flyBy = setTimeout(flySleigh, 8000);
      }
    } catch {} // storage blocked: skip the fly-by

    return () => {
      removeEventListener("keydown", onKey);
      clearTimeout(flyBy);
    };
  }, []);
  return null;
}

// ─── Typewriter placeholder for the SERP checker's keyword box ────────
const GIFT_IDEAS = [
  "e.g. christmas gifts for dad",
  "e.g. best christmas lights",
  "e.g. ugly christmas sweater",
  "e.g. hot chocolate recipe",
  "e.g. running shoes",
];
export const FIRST_GIFT_IDEA = GIFT_IDEAS[0];

/** Types and deletes festive example keywords in the input's placeholder (set on the DOM, so no re-renders). */
export function useGiftIdeas(ref: RefObject<HTMLInputElement | null>, on: boolean) {
  useEffect(() => {
    const input = ref.current;
    if (!on || !input || calm()) return;
    let i = 0;
    let n = GIFT_IDEAS[0].length;
    let deleting = true;
    const tick = () => {
      if (deleting && --n <= 5) {
        // back to "e.g. ": start typing the next idea
        deleting = false;
        i = (i + 1) % GIFT_IDEAS.length;
      } else if (!deleting && ++n >= GIFT_IDEAS[i].length) {
        deleting = true;
      }
      input.placeholder = GIFT_IDEAS[i].slice(0, n);
      t = setTimeout(tick, deleting ? (n === GIFT_IDEAS[i].length ? 1900 : 28) : 65);
    };
    let t = setTimeout(tick, 2400);
    return () => {
      clearTimeout(t);
      input.placeholder = FIRST_GIFT_IDEA;
    };
  }, [ref, on]);
}
