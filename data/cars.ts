import type { Car } from "./types";

// ─────────────────────────────────────────────────────────────
//  YOUR CARS (prices in MAD, see business.currency)
//  `null` = not known yet. Missing details are hidden; a missing price shows
//  "Ask us on WhatsApp".
//  Photos: put the file in /public/cars/ and write "/cars/file-name.jpg".
//  To crop new photos the same way, see scripts/crop-photos.py.
// ─────────────────────────────────────────────────────────────

const tiers = (d3: number | null, d7: number | null, d30: number | null) => [
  { fromDays: 3, price: d3 },
  { fromDays: 7, price: d7 },
  { fromDays: 30, price: d30 },
];

export const cars: Car[] = [
  {
    slug: "dacia-logan-diesel-manual",
    model: "Dacia Logan",
    year: 2026,
    gearbox: "manual",
    fuel: "diesel",
    seats: 5,
    doors: null,
    luggage: null,
    airCon: null,
    fleetCount: null,
    priceTiers: tiers(330, 300, 280),
    deposit: 0,
    noDepositPerDay: null,
    photo: "/cars/dacia-logan-diesel-manual.jpg",
    photoAlt: {
      en: "Light grey Dacia Logan saloon, front three-quarter view, at sunset",
      fr: "Dacia Logan berline gris clair, vue de trois quarts avant, au coucher du soleil",
    },
    note: null,
  },
  {
    slug: "dacia-logan-automatic",
    model: "Dacia Logan",
    year: 2025,
    gearbox: "automatic",
    fuel: "petrol",
    seats: 5,
    doors: null,
    luggage: null,
    airCon: null,
    fleetCount: null,
    priceTiers: tiers(330, 300, 280),
    deposit: 0,
    noDepositPerDay: null,
    photo: "/cars/dacia-logan-automatic.jpg",
    photoAlt: {
      en: "Grey Dacia Logan saloon, front three-quarter view, on a white background",
      fr: "Dacia Logan berline grise, vue de trois quarts avant, sur fond blanc",
    },
    note: null,
  },
  {
    slug: "dacia-sandero-stepway",
    model: "Dacia Sandero Stepway",
    year: 2025,
    gearbox: "manual",
    fuel: "diesel",
    seats: 5,
    doors: null,
    luggage: null,
    airCon: null,
    fleetCount: null,
    priceTiers: tiers(330, 300, 280),
    deposit: 0,
    noDepositPerDay: null,
    photo: "/cars/dacia-sandero-stepway.jpg",
    photoAlt: {
      en: "Green Dacia Sandero Stepway with black roof bars, front three-quarter view",
      fr: "Dacia Sandero Stepway verte avec barres de toit noires, vue de trois quarts avant",
    },
    note: null,
  },
  {
    slug: "peugeot-208-style",
    model: "Peugeot 208 Style",
    year: 2025,
    gearbox: "manual",
    fuel: "diesel",
    seats: 5,
    doors: null,
    luggage: null,
    airCon: null,
    fleetCount: null,
    priceTiers: tiers(330, 300, 280),
    deposit: null,
    noDepositPerDay: null,
    photo: "/cars/peugeot-208-style.jpg",
    photoAlt: {
      en: "Silver Peugeot 208 Style hatchback, rear three-quarter view",
      fr: "Peugeot 208 Style argent, vue de trois quarts arrière",
    },
    note: null,
  },
  {
    slug: "renault-clio-5",
    model: "Renault Clio 5",
    year: 2025,
    gearbox: "manual",
    fuel: "diesel",
    seats: 5,
    doors: null,
    luggage: null,
    airCon: null,
    fleetCount: null,
    priceTiers: tiers(330, 300, 280),
    deposit: null,
    noDepositPerDay: null,
    photo: "/cars/renault-clio-5.jpg",
    photoAlt: {
      en: "Grey Renault Clio 5, front three-quarter view, parked on sand by the sea",
      fr: "Renault Clio 5 grise, vue de trois quarts avant, garée sur le sable au bord de la mer",
    },
    note: null,
  },
];
