// ─────────────────────────────────────────────────────────────
//  PACKS
//  A pack is a ready-made choice of extras. Its price is simply the sum
//  of the extras below (no hidden discount). Texts are in /i18n.
// ─────────────────────────────────────────────────────────────

export const packs = [
  { id: "surf", extras: ["surf-rack"], suggestedCategory: "suv", place: "taghazout" },
  { id: "family", extras: ["child-seat", "second-driver"], suggestedCategory: "compact", place: "airport" },
  { id: "roadtrip", extras: ["second-driver"], suggestedCategory: "suv", place: "airport" },
] as const;

export type PackId = (typeof packs)[number]["id"];
