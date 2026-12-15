import { business } from "@/data/business";
import type { Locale } from "./i18n";

export const TO_ADD = "[TO ADD]";

export function money(amount: number | null | undefined, lang: Locale): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return TO_ADD;
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", {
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
