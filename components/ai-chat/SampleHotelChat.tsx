"use client";

import { useEffect, useRef, useState } from "react";
import { COLORS } from "@/components/site/constants";
import { track } from "@/lib/analytics";

/**
 * #sample: a ready-made chat with a fictional hotel (redline page 6). Scripted
 * replies only — no crawl, no real bookings, never asks for contact details.
 * The four starter questions show a sourced price, an unpublished discount,
 * language matching and a practice booking.
 */

type Msg = { from: "visitor" | "agent"; text: string; source?: boolean; offerSlot?: boolean; booked?: boolean };

const STARTERS = ["How much is a deluxe room?", "Do you offer a 20% discount?", "¿Incluye desayuno?", "Can I book Saturday at 2 PM?"];

const RATES = [
  ["Standard room", "$119 per night"],
  ["Deluxe room", "$149 per night, breakfast included"],
  ["Suite", "$229 per night, breakfast included"],
];

function reply(q: string): Msg {
  const t = q.toLowerCase();
  if (/desayuno|incluye|precio|habitaci/.test(t)) return { from: "agent", text: "Sí, el desayuno está incluido en la tarifa de la habitación deluxe ($149 por noche).", source: true };
  if (/discount|cheaper|deal|offer|promo|%/.test(t)) return { from: "agent", text: "I couldn’t find a discount in our rates. Would you like to ask the front desk? (In this sample the handover is simulated.)" };
  if (/book|saturday|reserve|tour|2 ?pm|appointment/.test(t)) return { from: "agent", text: "I can show you a sample hotel tour for Saturday at 2:00 PM ET. Try it?", offerSlot: true };
  if (/price|cost|rate|how much|deluxe|room|night|breakfast/.test(t)) return { from: "agent", text: "It’s $149 per night, including breakfast.", source: true };
  return { from: "agent", text: "I couldn’t find that on the sample hotel’s pages, so I won’t guess. A real chatbot would point you to the team here." };
}

export function SampleHotelChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [showRates, setShowRates] = useState(false);
  const opened = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question) return;
    if (!opened.current) {
      opened.current = true;
      track("ai_chat_sample_open", { page: "/ai-chat" });
    }
    setMsgs((m) => [...m, { from: "visitor", text: question }, reply(question)]);
    setText("");
  };

  const confirmSlot = () =>
    setMsgs((m) => [...m, { from: "visitor", text: "Yes, Saturday 2:00 PM ET" }, { from: "agent", text: "Practice booking confirmed: Saturday, 2:00 PM ET. Nothing was booked — this is a sample.", booked: true }]);

  return (
    <div id="sample" style={{ background: "#fff", borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,.18)", width: "100%", maxWidth: 400, overflow: "hidden", scrollMarginTop: 90, textAlign: "left" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "12px 16px", background: COLORS.blue, color: "#fff" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Try a sample chat</div>
          <div style={{ fontSize: 12, opacity: 0.9 }}>Sample hotel • No real bookings</div>
        </div>
        <button
          type="button"
          onClick={() => { setMsgs([]); setShowRates(false); }}
          style={{ background: "rgba(255,255,255,.18)", color: "#fff", border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
        >
          Reset
        </button>
      </div>

      <div ref={logRef} role="log" aria-live="polite" style={{ height: 260, overflowY: "auto", padding: 14, background: COLORS.softGray, display: "flex", flexDirection: "column", gap: 8 }}>
        {msgs.length === 0 && <p style={{ margin: "auto", fontSize: 13.5, color: COLORS.gray, textAlign: "center" }}>Ask anything, or pick a question below. Fictional content for the demo only.</p>}
        {msgs.map((m, i) => (
          <div key={i} style={{ alignSelf: m.from === "visitor" ? "flex-end" : "flex-start", maxWidth: "88%" }}>
            <div style={{ padding: "9px 12px", fontSize: 14, lineHeight: 1.45, borderRadius: m.from === "visitor" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: m.from === "visitor" ? COLORS.blue : "#fff", color: m.from === "visitor" ? "#fff" : COLORS.black }}>
              {m.text}
            </div>
            {m.source && (
              <button type="button" onClick={() => setShowRates((v) => !v)} style={{ marginTop: 4, background: "none", border: "none", padding: 0, color: COLORS.blue, fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                {showRates ? "Hide room rates" : "View room rates"} (source)
              </button>
            )}
            {m.offerSlot && i === msgs.length - 1 && (
              <button type="button" onClick={confirmSlot} style={{ marginTop: 6, background: "#fff", border: `1px solid ${COLORS.blue}`, color: COLORS.blue, borderRadius: 10, padding: "6px 10px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                Saturday, 2:00 PM ET
              </button>
            )}
            {m.booked && <div style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: COLORS.green }}>Practice booking</div>}
          </div>
        ))}
        {showRates && (
          <table style={{ background: "#fff", borderRadius: 10, fontSize: 13, borderCollapse: "collapse", width: "100%" }}>
            <caption style={{ textAlign: "left", fontSize: 12, color: COLORS.subtle, padding: "4px 0" }}>Sample hotel rates page</caption>
            <tbody>
              {RATES.map(([room, price]) => (
                <tr key={room}>
                  <th scope="row" style={{ textAlign: "left", padding: "6px 8px", fontWeight: 600 }}>{room}</th>
                  <td style={{ padding: "6px 8px", color: COLORS.gray }}>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
          {STARTERS.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} style={{ background: COLORS.blueBg, color: COLORS.black, border: "none", borderRadius: 999, padding: "6px 10px", fontSize: 12.5, cursor: "pointer", fontFamily: "inherit" }}>
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(text);
          }}
          style={{ display: "flex", gap: 6 }}
        >
          <label htmlFor="sample-chat-input" className="sr-only">Ask the sample hotel a question</label>
          <input id="sample-chat-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask the sample hotel…" maxLength={200} style={{ flex: 1, minWidth: 0, padding: "10px 12px", border: `1px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14, fontFamily: "inherit" }} />
          <button type="submit" style={{ background: COLORS.blue, color: "#fff", border: "none", borderRadius: 10, padding: "0 14px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Send</button>
        </form>
      </div>
    </div>
  );
}
