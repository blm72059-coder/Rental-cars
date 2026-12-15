import type { Extra } from "./types";

// ─────────────────────────────────────────────────────────────
//  EXTRAS (prices in MAD)
//  An extra with price `null` is hidden from the site until you set a price.
//  `per`: "day" or "rental".
// ─────────────────────────────────────────────────────────────

export const extras: Extra[] = [
  {
    id: "child-seat",
    name: { en: "Child seat", fr: "Siège enfant" },
    description: {
      en: "Tell us the age of each child.",
      fr: "Indiquez l'âge de chaque enfant.",
    },
    price: 50,
    per: "day",
    maxQuantity: 3,
  },
  {
    id: "second-driver",
    name: { en: "Second driver", fr: "Second conducteur" },
    description: {
      en: "A second person can drive. Bring their passport and driving licence.",
      fr: "Une deuxième personne peut conduire. Apportez son passeport et son permis.",
    },
    price: 50,
    per: "day",
    maxQuantity: 1,
  },
  {
    id: "full-cover",
    name: { en: "Full cover option", fr: "Option couverture complète" },
    description: {
      en: "Ask us for the exact cover before you choose it.",
      fr: "Demandez-nous la couverture exacte avant de la choisir.",
    },
    price: null, // hidden until you set a price per day
    per: "day",
    maxQuantity: 1,
  },
  {
    id: "surf-rack",
    name: { en: "Surf rack", fr: "Porte-surf" },
    description: {
      en: "Roof rack with straps for your boards.",
      fr: "Barres de toit avec sangles pour vos planches.",
    },
    price: null, // hidden until you set a price
    per: "rental",
    maxQuantity: 1,
  },
];
