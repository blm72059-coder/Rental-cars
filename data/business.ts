// ─────────────────────────────────────────────────────────────
//  YOUR BUSINESS DETAILS
//  Replace each `null` with the real value between quotes.
//  Example: name: "Atlas Cars Agadir",
// ─────────────────────────────────────────────────────────────

export const business = {
  name: null as string | null,

  // WhatsApp number in international format, digits only, no + or spaces.
  // Example: "212600000000"
  whatsapp: null as string | null,

  // Phone number as you want it displayed. Example: "+212 6 00 00 00 00"
  phoneDisplay: null as string | null,

  email: null as string | null,

  address: null as string | null,
  city: "Agadir",
  country: "MA",

  // Opening hours, written for people. Example: "Every day, 8:00 to 21:00"
  hours: { en: null as string | null, fr: null as string | null },

  // Your rental licence (agrément) number.
  licenceNumber: null as string | null,

  // If the rentals are legally run by another licensed agency, put its name here.
  // Leave null if you are the legal operator.
  legalOperator: null as string | null,

  // Currency used for every price on the site: "EUR" or "MAD".
  currency: "EUR" as "EUR" | "MAD",

  // Social links (optional)
  instagram: null as string | null,

  // Google Maps link to your office (optional)
  mapsUrl: null as string | null,
};
