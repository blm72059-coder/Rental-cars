import type { Place } from "./types";

// ─────────────────────────────────────────────────────────────
//  PICK-UP AND RETURN PLACES (fees in MAD)
//  `fee`: 0 = free, null = not set (visitors see "Ask us on WhatsApp").
//  The pick-up place fee is charged once, and the return place fee once.
//  `pickup` / `return`: where the car can be collected or returned.
//  `code` is added to WhatsApp messages.
// ─────────────────────────────────────────────────────────────

export const places: Place[] = [
  { id: "airport", name: { en: "Agadir Airport (AGA)", fr: "Aéroport d'Agadir (AGA)" }, fee: 0, code: "AGA", pickup: true, return: true },
  { id: "agadir", name: { en: "Agadir city / hotel", fr: "Agadir ville / hôtel" }, fee: 0, code: "AGD", pickup: true, return: true },
  { id: "taghazout", name: { en: "Taghazout", fr: "Taghazout" }, fee: 0, code: "TGZ", pickup: true, return: true },
  { id: "tamraght", name: { en: "Tamraght", fr: "Tamraght" }, fee: 0, code: "TMR", pickup: true, return: true },
  { id: "office", name: { en: "Our agency (Agadir)", fr: "Notre agence (Agadir)" }, fee: 0, code: "OFC", pickup: true, return: true },
  // One-way drop-off: return only
  { id: "marrakech", name: { en: "Marrakech (one-way drop-off)", fr: "Marrakech (retour aller simple)" }, fee: 900, code: "RAK", pickup: false, return: true },
  { id: "essaouira", name: { en: "Essaouira (one-way drop-off)", fr: "Essaouira (retour aller simple)" }, fee: 900, code: "ESU", pickup: false, return: true },
  { id: "casablanca", name: { en: "Casablanca (one-way drop-off)", fr: "Casablanca (retour aller simple)" }, fee: 1400, code: "CAS", pickup: false, return: true },
];

// true: the return place fee is charged too (needed for one-way drop-off fees).
export const chargeReturnFee = true;
