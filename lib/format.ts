import { business } from "@/data/business";
import type { Locale } from "./i18n";

export const TO_ADD = "[TO ADD]";

export function money(amount: number | null | undefined, lang: Locale): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return TO_ADD;
  const locale = lang === "fr" ? "fr-FR" : "en-GB";
  // Dirhams are written "330 MAD" in Morocco, in both languages.
  if (business.currency === "MAD")
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: amount % 1 === 0 ? 0 : 2 }).format(amount)}\u00a0MAD`;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: business.currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function orToAdd<T>(v: T | null | undefined, label?: string): string {
  if (v === null || v === undefined || v === "") return label ? `[TO ADD: ${label}]` : TO_ADD;
  return String(v);
}

export function siteName(): string {
  return business.name ?? "[TO ADD: business name]";
}
