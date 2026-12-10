/**
 * What one website ranking check returns: the position, the URL that ranks and
 * the sites above it. A one-off result, not a history — the history chart is
 * the rank tracker's demo. Fixed example data with made-up domains.
 */

const ABOVE = [
  { pos: 1, domain: "trailgear.com", url: "trailgear.com/rain-jackets" },
  { pos: 2, domain: "outdoorreviewlab.com", url: "outdoorreviewlab.com/best-rain-jackets" },
  { pos: 3, domain: "peakwear.com", url: "peakwear.com/mens/waterproof-jackets" },
  { pos: 4, domain: "summitsupply.com", url: "summitsupply.com/c/rain-jackets" },
  { pos: 5, domain: "jacketguide.net", url: "jacketguide.net/waterproof-rain-jacket-guide" },
  { pos: 6, domain: "rainready.co", url: "rainready.co/shop/jackets" },
];

export function RankCheckResultDemo() {
  return (
    <div className="mx-auto max-w-[880px] rounded-2xl border border-[#eaeaea] bg-white p-5 text-left shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[13px] text-[#6d6d6d]">
          <span className="font-semibold text-[#0b0d12]">waterproof rain jacket</span> · United States · Desktop · Google
        </div>
        <span className="rounded-full bg-[#ebf1ff] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#0454ff]">
          EXAMPLE RESULT
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[200px_1fr]">
        <div className="rounded-xl bg-[#f5f6f8] p-5">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6d6d6d]">Your position</div>
          <div className="mt-1 text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#0454ff]">#7</div>
          <div className="mt-2 text-[13px] text-[#6d6d6d]">yourstore.com · page 1 of the top 100</div>
        </div>
        <div className="rounded-xl bg-[#f5f6f8] p-5">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6d6d6d]">Ranking URL</div>
          <div className="mt-2 break-all text-[15px] font-medium text-[#0b0d12]">yourstore.com/collections/rain-jackets</div>
          <div className="mt-2 text-[13px] text-[#6d6d6d]">The page Google chose for this keyword.</div>
        </div>
      </div>

      <div className="mt-6 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6d6d6d]">Sites above you</div>
      <ol className="mt-2 divide-y divide-[#eaeaea] rounded-xl border border-[#eaeaea]">
        {ABOVE.map((r) => (
          <li key={r.pos} className="flex items-center gap-4 px-4 py-2.5 text-[14px]">
            <span className="w-8 shrink-0 font-semibold text-[#0b0d12]">#{r.pos}</span>
            <span className="w-44 shrink-0 truncate font-medium text-[#0b0d12]">{r.domain}</span>
            <span className="min-w-0 truncate text-[#6d6d6d]">{r.url}</span>
          </li>
        ))}
        <li className="flex items-center gap-4 bg-[#ebf1ff] px-4 py-2.5 text-[14px]">
          <span className="w-8 shrink-0 font-semibold text-[#0454ff]">#7</span>
          <span className="w-44 shrink-0 truncate font-medium text-[#0454ff]">yourstore.com</span>
          <span className="min-w-0 truncate text-[#0454ff]">yourstore.com/collections/rain-jackets</span>
        </li>
      </ol>
    </div>
  );
}
