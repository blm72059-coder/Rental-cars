/**
 * Missing information.
 * Visitors never see "[TO ADD]" markers: a detail that is still missing is hidden,
 * and a missing price shows "Ask us on WhatsApp".
 * To preview every gap while you fill in the data files, set NEXT_PUBLIC_SHOW_MISSING=1
 * in .env.local (it is also on automatically with `npm run dev`).
 */
export const showMissing = process.env.NEXT_PUBLIC_SHOW_MISSING === "1" || process.env.NODE_ENV === "development";

export function hasMissing(text: string | null | undefined): boolean {
  return text === null || text === undefined || text === "" || text.includes("[TO ADD");
}

/** Keep only the items whose text is complete (all of them in preview mode). */
export function complete<T>(items: T[], text: (item: T) => string | null | undefined): T[] {
  return showMissing ? items : items.filter((i) => !hasMissing(text(i)));
}
