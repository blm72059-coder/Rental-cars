// Pure price calculation. No imports so it can be tested and reused
// on the server (API route) and in the browser (booking form).
// Later, an online payment step can call `quote()` on the server to get the
// amount to charge, so the price is never trusted from the browser.

export type PricedExtra = {
  id: string;
  price: number | null;
  per: "day" | "rental";
  quantity: number;
};

export type QuoteInput = {
  pricePerDay: number | null; // already adjusted for rental length and season
  deposit: number | null;
  days: number;
  extras: PricedExtra[];
  pickupFee: number | null;
  returnFee: number | null;
  noDeposit: boolean; // the visitor chose to remove the deposit
  noDepositPerDay?: number | null; // price per day of that option
};

export type Quote = {
  days: number;
  pricePerDay: number | null;
  carTotal: number | null;
  extrasTotal: number | null;
  deliveryTotal: number | null;
  total: number | null; // null when any price is still missing
  deposit: number | null; // refundable, shown separately, never added to total
  complete: boolean;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Rental days: every started 24 hours counts as one day. Minimum 1. */
export function rentalDays(pickup: Date, dropoff: Date): number {
  const ms = dropoff.getTime() - pickup.getTime();
  if (!Number.isFinite(ms) || ms <= 0) return 0;
  return Math.max(1, Math.ceil(ms / MS_PER_DAY - 1e-9));
}

/** Daily price for a rental length: the tier with the highest `fromDays` not above `days`. */
export function tierPrice(tiers: { fromDays: number; price: number | null }[], days: number): number | null {
  if (!tiers.length) return null;
  const sorted = [...tiers].sort((a, b) => a.fromDays - b.fromDays);
  let chosen = sorted[0];
  for (const t of sorted) if (days >= t.fromDays) chosen = t;
  return chosen.price;
}

/** Highest season increase (in %) for a pick-up date "YYYY-MM-DD". Seasons use "MM-DD" and may cross the new year. */
export function seasonPercent(seasons: { from: string; to: string; increasePercent: number }[], pickupDate: string): number {
  const md = pickupDate.slice(5, 10);
  let pct = 0;
  for (const s of seasons) {
    const inside = s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to;
    if (inside) pct = Math.max(pct, s.increasePercent);
  }
  return pct;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function withPercent(price: number | null, percent: number): number | null {
  return price === null ? null : round2(price * (1 + percent / 100));
}

function sum(values: (number | null)[]): number | null {
  let total = 0;
  for (const v of values) {
    if (v === null) return null;
    total += v;
  }
  return round2(total);
}

export function quote(input: QuoteInput): Quote {
  const days = Math.max(0, Math.floor(input.days));
  const carTotal = input.pricePerDay === null ? null : round2(input.pricePerDay * days);
  const optionLines = input.extras
    .filter((e) => e.quantity > 0)
    .map((e) => (e.price === null ? null : e.price * e.quantity * (e.per === "day" ? days : 1)));
  if (input.noDeposit) optionLines.push(input.noDepositPerDay == null ? null : input.noDepositPerDay * days);
  const extrasTotal = sum(optionLines);
  const deliveryTotal = sum([input.pickupFee, input.returnFee]);
  const total = sum([carTotal, extrasTotal, deliveryTotal]);
  const deposit = input.noDeposit ? 0 : input.deposit;
  return { days, pricePerDay: input.pricePerDay, carTotal, extrasTotal, deliveryTotal, total, deposit, complete: total !== null };
}
