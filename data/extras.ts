import type { Extra } from "./types";

// ─────────────────────────────────────────────────────────────
//  EXTRAS
//  Set `price` (null = not set yet). `per`: "day" or "rental".
// ─────────────────────────────────────────────────────────────

export const extras: Extra[] = [
  {
    id: "child-seat",
    name: { en: "Child seat", fr: "Siège enfant" },
    description: {
      en: "Baby seat or booster. Tell us the child's age.",
      fr: "Siège bébé ou rehausseur. Indiquez l'âge de l'enfant.",
    },
    price: null,
    per: "day",
    maxQuantity: 3,
  },
  {
    id: "surf-rack",
    name: { en: "Surf rack", fr: "Porte-surf" },
    description: {
      en: "Roof rack with straps for your boards.",
      fr: "Barres de toit avec sangles pour vos planches.",
    },
    price: null,
    per: "rental",
    maxQuantity: 1,
  },
  {
    id: "second-driver",
    name: { en: "Second driver", fr: "Second conducteur" },
    description: {
      en: "A second person can drive. Bring their licence.",
      fr: "Une deuxième personne peut conduire. Apportez son permis.",
    },
    price: null,
    per: "rental",
    maxQuantity: 1,
  },
  {
    id: "no-deposit",
    name: { en: "No-deposit option", fr: "Option sans caution" },
    description: {
      en: "No deposit blocked on your card. Conditions apply.",
      fr: "Aucune caution bloquée sur votre carte. Sous conditions.",
    },
    price: null,
    per: "day",
    maxQuantity: 1,
  },
];
