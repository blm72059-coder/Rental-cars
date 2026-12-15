import { cars } from "@/data/cars";

/** Every page, without language prefix. Used for the sitemap and the link check. */
export const staticPaths = [
  "/",
  "/agadir-airport",
  "/taghazout",
  "/no-deposit",
  "/automatic-suv",
  "/cars",
  "/book",
  "/about",
  "/contact",
  "/faq",
  "/terms",
  "/privacy",
  "/cookies",
];

export function allPaths(): string[] {
  return [...staticPaths, ...cars.map((c) => `/cars/${c.slug}`)];
}
