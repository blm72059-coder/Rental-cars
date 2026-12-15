// ─────────────────────────────────────────────────────────────
//  YOUR BUSINESS DETAILS
//  Replace each `null` with the real value between quotes.
//  A `null` value is hidden from visitors.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: "HAYFA CARS" as string | null,

  // WhatsApp number in international format, digits only, no + or spaces.
  whatsapp: "212663100304" as string | null,

  // Phone number as displayed.
  phoneDisplay: "+212 663 100 304" as string | null,

  // 24/7 breakdown assistance number, as displayed.
  breakdownPhone: "+212 663 100 304" as string | null,

  email: "Adam.alsharif11@gmail.com" as string | null,

  address: "GARAGE N° 36, Rue 904, Agadir 80000" as string | null,
  city: "Agadir",
  postalCode: "80000",
  country: "MA",

  // Opening hours, written for people.
  hours: { en: "09:00 – 21:00" as string | null, fr: "09:00 – 21:00" as string | null },

  // Legal numbers. Hidden until filled in.
  licenceNumber: null as string | null, // agrément
  ice: null as string | null,
  rc: null as string | null, // Registre du commerce

  // If the rentals are legally run by another licensed agency, put its name here.
  legalOperator: null as string | null,

  // Currency used for every price on the site.
  currency: "MAD" as "EUR" | "MAD",

  // Shortest rental, in days.
  minDays: 3,

  instagram: "https://www.instagram.com/hayfa_cars__location_voiture/" as string | null,
  facebook: "https://www.facebook.com/profile.php?id=100063028909634" as string | null,
  tiktok: null as string | null,

  mapsUrl:
    "https://www.google.com/maps/place/Hayfa+cars/@30.4024192,-9.5555975,804m/data=!3m2!1e3!4b1!4m6!3m5!1s0xdb3b78620d4d07d:0x8158fe8788be9d46!8m2!3d30.4024146!4d-9.5530172!16s%2Fg%2F11v0b4h908" as
      | string
      | null,
  geo: { lat: 30.4024146, lng: -9.5530172 },
};
