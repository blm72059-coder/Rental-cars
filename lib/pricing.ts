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
  pricePerDay: number | null;
  deposit: number | null;
  days: number;
  extras: PricedExtra[];
  pickupFee: number | null;
  returnFee: number | null;
  noDeposit: boolean;
};

export type Quote = {
  days: number;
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

const round2 = (n: number) => Math.round(n * 100) / 100;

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
  const extrasTotal = sum(
    input.extras
      .filter((e) => e.quantity > 0)
      .map((e) => (e.price === null ? null : e.price * e.quantity * (e.per === "day" ? days : 1))),
  );
  const deliveryTotal = sum([input.pickupFee, input.returnFee]);
  const total = sum([carTotal, extrasTotal, deliveryTotal]);
  const deposit = input.noDeposit ? 0 : input.deposit;
  return { days, carTotal, extrasTotal, deliveryTotal, total, deposit, complete: total !== null };
}
