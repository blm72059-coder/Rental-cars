import { cars } from "@/data/cars";
import { extras } from "@/data/extras";
import { places, chargeReturnFee } from "@/data/places";
import { business } from "@/data/business";
import { quote, rentalDays, type Quote } from "./pricing";
import { parseDateTime, type BookingInput } from "./validate";
import type { Dict, Locale } from "./i18n";

/** The part of the dictionary the booking helpers need (keeps the browser bundle small). */
export type BookT = Pick<Dict, "categories"> & { pages: Pick<Dict["pages"], "book"> };
import { money } from "./format";

// ─────────────────────────────────────────────────────────────
// Booking model. Today a booking is only a REQUEST (status "requested").
// To add online payment later:
//   1. Recompute the price on the server with quoteFor() (never trust the browser).
//   2. Create a payment (e.g. a Stripe Checkout session) for the amount you want.
//   3. Move the status to "awaiting_payment", then "paid" from the payment webhook.
// ─────────────────────────────────────────────────────────────

export type BookingStatus = "requested" | "confirmed" | "awaiting_payment" | "paid" | "cancelled";

export type BookingRecord = {
  ref: string;
  status: BookingStatus;
  createdAt: string;
  input: BookingInput;
  quote: Quote;
};

export const placeIds = places.map((p) => p.id);
export const carSlugs = cars.map((c) => c.slug);

export function findCar(slug: string) {
  return cars.find((c) => c.slug === slug) ?? null;
}
export function findPlace(id: string) {
  return places.find((p) => p.id === id) ?? null;
}

export function daysFor(input: Pick<BookingInput, "pickupDate" | "pickupTime" | "returnDate" | "returnTime">): number {
  const a = parseDateTime(input.pickupDate, input.pickupTime);
  const b = parseDateTime(input.returnDate, input.returnTime);
  if (a === null || b === null) return 0;
  return rentalDays(new Date(a), new Date(b));
}

export function cleanExtras(raw: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const e of extras) {
    const q = Math.floor(Number(raw?.[e.id] ?? 0));
    if (q > 0) out[e.id] = Math.min(q, e.maxQuantity);
  }
  return out;
}

export function quoteFor(input: BookingInput): Quote {
  const car = findCar(input.car);
  const chosen = cleanExtras(input.extras);
  const pickup = findPlace(input.pickupPlace);
  const ret = findPlace(input.returnPlace);
  return quote({
    pricePerDay: car ? car.pricePerDay : null,
    deposit: car ? car.deposit : null,
    days: daysFor(input),
    extras: extras.map((e) => ({ id: e.id, price: e.price, per: e.per, quantity: chosen[e.id] ?? 0 })),
    pickupFee: pickup ? pickup.fee : 0,
    returnFee: chargeReturnFee && ret ? ret.fee : 0,
    noDeposit: (chosen["no-deposit"] ?? 0) > 0,
  });
}

export function newRef(): string {
  const d = new Date();
  const stamp = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `R${stamp}-${rnd}`;
}

export function humanDate(date: string, time: string, lang: Locale): string {
  const ms = parseDateTime(date, time);
  if (ms === null) return `${date} ${time}`;
  const day = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(ms));
  return `${day}, ${time}`;
}

export function daysLabel(n: number, t: BookT): string {
  return n === 1 ? t.pages.book.day : t.pages.book.days.replace("{n}", String(n));
}

export function carLabel(slug: string, t: BookT): string {
  const car = findCar(slug);
  if (!car) return "—";
  if (car.model) return car.year ? `${car.model} (${car.year})` : car.model;
  return `${car.category ? t.categories[car.category] : "Car"} (${car.slug})`;
}

/** The full booking written as a WhatsApp message. Never sent to analytics. */
export function bookingText(input: BookingInput, q: Quote, t: BookT, ref?: string): string {
  const lang = input.lang;
  const w = t.pages.book.wa;
  const chosen = cleanExtras(input.extras);
  const extrasText =
    extras
      .filter((e) => chosen[e.id])
      .map((e) => (chosen[e.id] > 1 ? `${e.name[lang]} ×${chosen[e.id]}` : e.name[lang]))
      .join(", ") || w.none;
  const m = (v: number | null) => (v === null ? w.toConfirm : money(v, lang));
  const lines = [
    w.intro,
    ref ? `${w.ref}: ${ref}` : null,
    `${w.car}: ${carLabel(input.car, t)}`,
    `${w.pickup}: ${findPlace(input.pickupPlace)?.name[lang] ?? "—"}, ${humanDate(input.pickupDate, input.pickupTime, lang)}`,
    `${w.return}: ${findPlace(input.returnPlace)?.name[lang] ?? "—"}, ${humanDate(input.returnDate, input.returnTime, lang)}`,
    `${w.duration}: ${daysLabel(q.days, t)}`,
    `${w.extras}: ${extrasText}`,
    `${w.delivery}: ${m(q.deliveryTotal)}`,
    `${w.total}: ${m(q.total)}`,
    `${w.deposit}: ${m(q.deposit)}`,
    input.name.trim() ? `${w.name}: ${input.name.trim()}` : null,
    input.email.trim() ? `${w.email}: ${input.email.trim()}` : null,
    input.flight.trim() ? `${w.flight}: ${input.flight.trim().toUpperCase()}` : null,
    input.message.trim() ? `${w.message}: ${input.message.trim()}` : null,
  ];
  return lines.filter(Boolean).join("\n");
}

export const currency = business.currency;
