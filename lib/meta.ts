import type { Metadata } from "next";
import { alternates, fmt, href, type Locale } from "./i18n";
import { siteName } from "./format";

/** Unique title and description per page, with hreflang and social sharing data. */
export function pageMeta(lang: Locale, path: string, title: string, description: string, vars: Record<string, string> = {}): Metadata {
  const fullTitle = fmt(title, { name: siteName(), ...vars });
  const desc = fmt(description, vars);
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: alternates(lang, path),
    openGraph: {
      title: fullTitle,
      description: desc,
      url: href(lang, path),
      locale: lang === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: lang === "fr" ? "en_GB" : "fr_FR",
    },
    twitter: { title: fullTitle, description: desc },
  };
}
