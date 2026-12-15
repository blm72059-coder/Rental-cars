import type { Text } from "./types";

// ─────────────────────────────────────────────────────────────
//  RENTAL RULES (English and French)
//  null = not provided yet: the rule is hidden from visitors.
// ─────────────────────────────────────────────────────────────

type Rule = Text | null;

export const rules: {
  insurance: Rule;
  excess: Rule;
  mileage: Rule;
  fuel: Rule;
  cancellation: Rule;
  minimumAge: Rule;
  licence: Rule;
  documents: Rule;
  payment: Rule;
} = {
  insurance: {
    en: "Third-party liability insurance (RC) is included.",
    fr: "L'assurance responsabilité civile (RC) est incluse.",
  },
  documents: {
    en: "Your passport and your driving licence.",
    fr: "Votre passeport et votre permis de conduire.",
  },
  excess: null,
  mileage: null,
  fuel: null,
  cancellation: null,
  minimumAge: null,
  licence: null, // years with a driving licence
  payment: null,
};
