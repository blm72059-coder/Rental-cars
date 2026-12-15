// ─────────────────────────────────────────────────────────────
//  REVIEWS
//  Only add real reviews, copied from Google, WhatsApp, etc., with permission.
//  The reviews section stays hidden while this list is empty.
// ─────────────────────────────────────────────────────────────

export type Review = {
  author: string; // first name + initial, e.g. "Sarah K."
  from: string | null; // e.g. "Manchester, UK"
  text: string;
  source: string; // e.g. "Google"
  date: string; // e.g. "2026-10"
  lang: "en" | "fr";
};

export const reviews: Review[] = [];

// Optional link where people can read all your reviews (e.g. your Google profile).
export const reviewsLink: string | null = null;
