import type { MetadataRoute } from "next";
import { allPaths } from "@/lib/routes";
import { href, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return allPaths().flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}${href(lang, path) === "/" ? "" : href(lang, path)}` || siteUrl,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : ["/agadir-airport", "/taghazout", "/book"].includes(path) ? 0.9 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}${href(l, path) === "/" ? "" : href(l, path)}`])),
      },
    })),
  );
}
