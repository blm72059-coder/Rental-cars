import { href, type Locale } from "./i18n";

/** Link to the booking form, with the page code so we know where the visitor came from. */
export function bookUrl(lang: Locale, src: string, params: Record<string, string | undefined> = {}): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
  q.set("src", src);
  return `${href(lang, "/book")}?${q.toString()}`;
}
