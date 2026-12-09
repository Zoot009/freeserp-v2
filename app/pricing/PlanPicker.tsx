"use client";

// The plan row: a Monthly / Annual toggle over the cards. Client-side only for
// the toggle — every price is in the static HTML (annual is the default view),
// so the page still renders without JS.

import { useState, type ReactNode } from "react";
import { AppCtaLink } from "@/components/site/AppCtaLink";
import { ComparePlans } from "./ComparePlans";
import { CREDIT_PLANS, FREE_MONTHS, LITE_PLAN, planSlug, whatItBuys, type CreditPlan, type PlanSize } from "./PricingPlans";

type Interval = "month" | "year";

// Rounded down, so a discount is never overstated.
const pct = (price: number, now: number) => Math.round((1 - now / price) * 100);
const MAX_OFF = Math.max(...CREDIT_PLANS.flatMap((p) => (p.sizes ?? [p]).map((s) => pct(s.price, s.annual))));

// Christmas & New Year wording on the annual saving, until 6 Jan 2027. Checked
// in the browser, so the page drops it on time without a redeploy (the static
// HTML may still say it until the next build — hence suppressHydrationWarning).
const FESTIVE = Date.now() < Date.UTC(2027, 0, 7);
const short = (credits: number) => `${credits / 1000}K`;
const AGENCY_SIZES = CREDIT_PLANS.find((p) => p.sizes)!.sizes!;

/** Price line plus a caption saying what is actually charged, and when. */
function Price({ now, was, note }: { now: number; was?: number; note: string }) {
  return (
    <>
      <div className="pp-price">
        {was !== undefined && was > now && <s>${was}</s>}
        <b>${now}</b>
        <span>/mo</span>
      </div>
      <p className="pp-note">{note}</p>
    </>
  );
}

function Credits({ credits, lines }: { credits: string; lines: string[] }) {
  return (
    <div className="pp-credits">
      <p>
        <span className="pp-plus" aria-hidden>+</span>
        <b>{credits}</b> / month
      </p>
      <ul>
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

/** `agency` is the size picked on the sized card, shared with the comparison table. */
function PaidCard({ plan, interval, agency, setAgency }: { plan: CreditPlan; interval: Interval; agency: PlanSize; setAgency: (s: PlanSize) => void }) {
  const size = plan.sizes ? agency : plan;
  const annual = interval === "year";
  const save = (size.price - size.annual) * 12;
  const off = annual ? pct(size.price, size.annual) : size.intro ? pct(size.price, size.intro) : 0;
  const tone = plan.popular ? " pp-card--featured" : plan.sizes ? " pp-card--top" : "";
  return (
    <div className={`pp-card${tone}`}>
      <div className="pp-panel">
        <div className="pp-head">
          <h3>{plan.label}</h3>
          {plan.popular && <span className="pp-chip">Most popular</span>}
          {plan.sizes && (
            <div className="pp-sizes" role="group" aria-label={`${plan.label} credits per month`}>
              {plan.sizes.map((s) => (
                <button key={s.slug} type="button" aria-pressed={s.slug === size.slug} onClick={() => setAgency(s)}>
                  {short(s.credits)}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="pp-who">{plan.who}</p>
        {annual ? (
          <Price
            now={size.annual}
            was={size.price}
            note={`$${(size.annual * 12).toLocaleString()} charged today, renews yearly${save > 0 ? ` · save $${save.toLocaleString()}` : ""}`}
          />
        ) : size.intro ? (
          <Price now={size.intro} was={size.price} note={`First month, then renews at $${size.price}/mo`} />
        ) : (
          <Price now={size.price} note="Billed monthly, cancel any time" />
        )}
        <AppCtaLink path={`/pricing?plan=${planSlug(size, annual)}`} className="pp-cta">
          Get {plan.label}
          {off > 0 && <span className="pp-off">−{off}%</span>}
        </AppCtaLink>
      </div>
      <Credits credits={`${size.credits.toLocaleString()} credits`} lines={whatItBuys(size.credits)} />
    </div>
  );
}

/**
 * The plan cards and the comparison table, sharing one Monthly / Annual toggle
 * so the table's prices always match the cards. `children` sits under the cards.
 */
export function Plans({ children }: { children: ReactNode }) {
  const [interval, setBilling] = useState<Interval>("year");
  const [agency, setAgency] = useState<PlanSize>(AGENCY_SIZES[0]!);
  return (
    <>
      <section style={{ maxWidth: 1320, margin: "0 auto", padding: "52px 16px 46px" }}>
        <PlanPicker interval={interval} setBilling={setBilling} agency={agency} setAgency={setAgency} />
        {children}
      </section>
      <ComparePlans annual={interval === "year"} agency={agency} />
    </>
  );
}

function PlanPicker({
  interval,
  setBilling,
  agency,
  setAgency,
}: {
  interval: Interval;
  setBilling: (v: Interval) => void;
  agency: PlanSize;
  setAgency: (s: PlanSize) => void;
}) {
  return (
    <>
      <div className="pp-bar">
        <div>
          <h2>Individual plans</h2>
          <p suppressHydrationWarning>
            {FESTIVE
              ? `🎄 Christmas & New Year offer: pay yearly and save up to ${MAX_OFF}%.`
              : `Pay yearly and save up to ${MAX_OFF}%.`}
          </p>
          <p>
            One login per plan. Need several people on one balance? <a href="#teams">See team plans</a>
          </p>
        </div>
        <div className="pp-toggles">
          <div className="pp-seg" role="group" aria-label="Billing">
            {(
              [
                ["month", "Monthly"],
                ["year", "Annual"],
              ] as const
            ).map(([v, text]) => (
              <button key={v} type="button" aria-pressed={interval === v} onClick={() => setBilling(v)}>
                {text}
              </button>
            ))}
          </div>
          <span className={`pp-max-off${FESTIVE ? " pp-max-off--festive" : ""}`} suppressHydrationWarning>
            {FESTIVE ? `🎄 Holiday sale · up to ${MAX_OFF}% off` : `Up to ${MAX_OFF}% off`}
          </span>
        </div>
      </div>

      <div className={`pp-row ${interval === "year" ? "pp-row--5" : "pp-row--4"}`}>
        <div className="pp-card">
          <div className="pp-panel">
            <div className="pp-head">
              <h3>Free Trial</h3>
              <span className="pp-chip pp-chip--quiet">{FREE_MONTHS} Months</span>
            </div>
            <p className="pp-who">
              Get {FREE_MONTHS} months of free access to Google rank tracking. No credit card required.
            </p>
            <Price now={0} note={`Free access ends after ${FREE_MONTHS} months — then pick a plan to keep going`} />
            <AppCtaLink path="/signup" className="pp-cta">
              Start free trial
            </AppCtaLink>
          </div>
          <Credits credits="100 credits" lines={["Refilled on the 1st", ...whatItBuys(100).slice(0, 1)]} />
        </div>

        {interval === "year" && (
        <div className="pp-card">
          <div className="pp-panel">
            <div className="pp-head">
              <h3>{LITE_PLAN.label}</h3>
              <span className="pp-chip pp-chip--quiet">Annual only</span>
            </div>
            <p className="pp-who">Every paid tool, at light use</p>
            <Price now={LITE_PLAN.annual} note={`$${LITE_PLAN.annual * 12} charged today, renews yearly`} />
            <AppCtaLink path={`/pricing?plan=${LITE_PLAN.slug}`} className="pp-cta">
              Get Lite
            </AppCtaLink>
          </div>
          <Credits
            credits={`${LITE_PLAN.credits} credits`}
            lines={["50 projects, 500-page audits", ...whatItBuys(LITE_PLAN.credits).slice(0, 1)]}
          />
        </div>
        )}

        {CREDIT_PLANS.map((plan) => (
          <PaidCard key={plan.slug} plan={plan} interval={interval} agency={agency} setAgency={setAgency} />
        ))}
      </div>
    </>
  );
}
