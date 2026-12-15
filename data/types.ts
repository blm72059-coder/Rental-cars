// Shared types for the data files. You do not need to edit this file.
// A value of `null` means "not provided yet". Visitors never see a guess:
// the detail is hidden, or a price shows "Ask us on WhatsApp".

export type Text = { en: string; fr: string };

export type Gearbox = "manual" | "automatic";
export type Fuel = "petrol" | "diesel" | "hybrid" | "electric";

/** Price per day from a minimum number of days. Example: { fromDays: 7, price: 300 } */
export type PriceTier = { fromDays: number; price: number | null };

export type Car = {
  slug: string; // used in the web address: /cars/<slug>
  model: string; // e.g. "Dacia Logan"
  year: number | null;
  gearbox: Gearbox;
  fuel: Fuel;
  seats: number | null;
  doors: number | null;
  luggage: number | null; // number of large suitcases
  airCon: boolean | null;
  fleetCount: number | null; // how many of this car you have (not shown to visitors)
  /** Daily price by rental length, smallest fromDays first. */
  priceTiers: PriceTier[];
  /** Refundable deposit. 0 = no deposit. null = not set (visitors see "Ask us on WhatsApp"). */
  deposit: number | null;
  /** Price per day to remove the deposit. null = option not offered on the site. */
  noDepositPerDay: number | null;
  photo: string | null; // e.g. "/cars/dacia-logan.jpg" (file in /public/cars)
  photoAlt: Text | null;
  note: Text | null; // optional short line shown on the car page
};

export type Extra = {
  id: string;
  name: Text;
  description: Text;
  price: number | null; // null = hidden from the site until you set a price
  per: "day" | "rental";
  maxQuantity: number;
};

export type Place = {
  id: string;
  name: Text;
  fee: number | null; // 0 = free, null = not set ("Ask us on WhatsApp")
  code: string; // short code added to WhatsApp messages
  pickup: boolean; // can the car be collected here?
  return: boolean; // can the car be returned here?
};

export type Season = {
  name: Text;
  from: string; // "MM-DD", e.g. "07-01"
  to: string; // "MM-DD", e.g. "08-31"
  increasePercent: number; // e.g. 20 for +20%
};
