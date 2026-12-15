import en from "@/i18n/en";
import fr from "@/i18n/fr";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries = { en, fr };
export type Dict = typeof en;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDict(lang: Locale): Dict {
  return dictionaries[lang];
}

/** Build a link for a language. English has no prefix, French lives under /fr. */
export function href(lang: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  if (lang === "en") return clean || "/";
  return `/fr${clean}`;
}

/** Replace {name} tokens in a string. */
export function fmt(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/** hreflang alternates for a path that exists in both languages. */
export function alternates(lang: Locale, path: string) {
  return {
    canonical: href(lang, path),
    languages: {
      en: href("en", path),
      fr: href("fr", path),
      "x-default": href("en", path),
    },
  };
}
