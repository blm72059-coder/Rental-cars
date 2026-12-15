import type { Season } from "./types";

// ─────────────────────────────────────────────────────────────
//  HIGH SEASONS
//  The car price per day goes up by `increasePercent` when the pick-up date
//  falls inside a season. Leave the list empty for no season pricing.
//  Example:
//  { name: { en: "Summer", fr: "Été" }, from: "07-01", to: "08-31", increasePercent: 20 },
// ─────────────────────────────────────────────────────────────

export const seasons: Season[] = [];
