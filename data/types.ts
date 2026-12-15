// Shared types for the data files. You do not need to edit this file.
// A value of `null` means "not provided yet": the site shows a visible [TO ADD] label.

export type Text = { en: string; fr: string };

export type Gearbox = "manual" | "automatic";
export type Category = "small" | "compact" | "suv" | "van";

export type Car = {
  slug: string; // used in the web address: /cars/<slug>
  model: string | null; // e.g. "Dacia Sandero"
  year: number | null;
  gearbox: Gearbox | null;
  category: Category | null;
  seats: number | null;
  doors: number | null;
  luggage: number | null; // number of large suitcases
  fuel: "petrol" | "diesel" | "hybrid" | "electric" | null;
  airCon: boolean | null;
  pricePerDay: number | null; // in business.currency
  deposit: number | null; // refundable deposit, in business.currency
  photo: string | null; // e.g. "/cars/sandero.jpg" (put the file in /public/cars)
  photoAlt: Text | null;
  note: Text | null; // optional short line shown on the car page
};

export type Extra = {
  id: "child-seat" | "surf-rack" | "second-driver" | "no-deposit" | (string & {});
  name: Text;
  description: Text;
  price: number | null;
  per: "day" | "rental"; // charged per day, or once per rental
  maxQuantity: number; // 1 for on/off extras, more for child seats
};

export type Place = {
  id: string;
  name: Text;
  fee: number | null; // delivery fee, once per rental (0 = free)
  code: string; // short code added to WhatsApp messages
};
