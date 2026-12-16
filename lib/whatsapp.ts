import { business } from "@/data/business";

/** Short codes added to every WhatsApp message, to know which page it came from. */
export const pageCodes = {
  home: "HOME",
  airport: "AIRPORT",
  taghazout: "TGZ",
  noDeposit: "NODEP",
  automatic: "AUTO",
  cars: "CARS",
  car: "CAR",
  book: "BOOK",
  about: "ABOUT",
  contact: "CONTACT",
  faq: "FAQ",
  legal: "LEGAL",
} as const;
export type PageCode = (typeof pageCodes)[keyof typeof pageCodes];

export function whatsappUrl(text: string, code: PageCode | string): string {
  const t = text.trim();
  // Short messages keep the code on the same line; full bookings get it on its own line.
  const body = t.includes("\n") ? `${t}\n(${code})` : `${t} (${code})`;
  const number = business.whatsapp?.replace(/\D/g, "");
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(body)}`;
}

export function phoneHref(): string | null {
  const raw = business.phoneDisplay ?? business.whatsapp;
  if (!raw) return null;
  const digits = raw.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("+") ? digits : `+${digits}`}`;
}
