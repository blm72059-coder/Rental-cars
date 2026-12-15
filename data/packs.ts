// ─────────────────────────────────────────────────────────────
//  PACKS
//  A pack is a car with a ready-made choice of extras.
//  Its price is the normal price of the car plus the extras. No hidden discount.
//  Extras without a price are left out automatically. Texts are in /i18n.
// ─────────────────────────────────────────────────────────────

export const packs = [
  { id: "surf", car: "dacia-sandero-stepway", extras: [] as string[], place: "taghazout" },
  { id: "family", car: "dacia-logan-diesel-manual", extras: ["child-seat", "second-driver"], place: "airport" },
  { id: "roadtrip", car: "renault-clio-5", extras: ["second-driver"], place: "airport" },
] as const;

export type PackId = (typeof packs)[number]["id"];
