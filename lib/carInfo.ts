import type { Car } from "@/data/types";
import type { Dict, Locale } from "./i18n";
import { fmt } from "./i18n";
import { money } from "./format";
import { business } from "@/data/business";

type C = Pick<Dict["common"], "manual" | "automatic" | "fuels" | "tierRange" | "tierPlus">;

export function gearboxLabel(car: Car, t: { common: Pick<C, "manual" | "automatic"> }): string {
  return car.gearbox === "manual" ? t.common.manual : t.common.automatic;
}

export function fuelLabel(car: Car, t: { common: Pick<C, "fuels"> }): string {
  return t.common.fuels[car.fuel];
}

/** Price rows for a car: "3–6 days · 330 MAD", "7–29 days · 300 MAD", "30+ days · 280 MAD". Rows without a price are left out. */
export function tierRows(car: Car, t: { common: C }, lang: Locale): { label: string; price: string; amount: number }[] {
  const sorted = [...car.priceTiers].sort((a, b) => a.fromDays - b.fromDays);
  return sorted.flatMap((tier, i) => {
    if (tier.price === null) return [];
    const from = Math.max(tier.fromDays, business.minDays);
    const next = sorted[i + 1];
    const label = next ? fmt(t.common.tierRange, { from, to: next.fromDays - 1 }) : fmt(t.common.tierPlus, { from });
    return [{ label, price: money(tier.price, lang), amount: tier.price }];
  });
}

/** The lowest daily price of a car, or null when no price is set. */
export function lowestPrice(car: Car): number | null {
  const prices = car.priceTiers.map((p) => p.price).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
