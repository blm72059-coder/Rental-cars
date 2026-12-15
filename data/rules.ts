import type { Text } from "./types";

// ─────────────────────────────────────────────────────────────
//  RENTAL RULES
//  Write each rule in English and French. null = not provided yet.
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
  noDepositConditions: Rule;
  payment: Rule;
} = {
  insurance: null, // e.g. { en: "Basic insurance included.", fr: "Assurance de base incluse." }
  excess: null,
  mileage: null,
  fuel: null,
  cancellation: null,
  minimumAge: null,
  licence: null,
  noDepositConditions: null,
  payment: null,
};
