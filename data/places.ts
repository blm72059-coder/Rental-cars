import type { Place } from "./types";

// ─────────────────────────────────────────────────────────────
//  PICK-UP AND RETURN PLACES
//  `fee` is charged once per rental. Use 0 for free. null = not set yet.
//  `code` is added to WhatsApp messages so you know where it came from.
// ─────────────────────────────────────────────────────────────

export const places: Place[] = [
  { id: "airport", name: { en: "Agadir Airport (AGA)", fr: "Aéroport d'Agadir (AGA)" }, fee: null, code: "AGA" },
  { id: "agadir", name: { en: "Agadir city / hotel", fr: "Agadir ville / hôtel" }, fee: null, code: "AGD" },
  { id: "taghazout", name: { en: "Taghazout", fr: "Taghazout" }, fee: null, code: "TGZ" },
  { id: "tamraght", name: { en: "Tamraght", fr: "Tamraght" }, fee: null, code: "TMR" },
  { id: "office", name: { en: "Our office", fr: "Notre agence" }, fee: null, code: "OFC" },
];
