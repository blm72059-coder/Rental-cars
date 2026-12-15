// ─────────────────────────────────────────────────────────────
//  PAGE PHOTOS (car photos are in cars.ts)
//  1. Put the file in /public/photos/   e.g. /public/photos/airport-arrivals.jpg
//  2. Replace null with its path:        "/photos/airport-arrivals.jpg"
//  The text shown on each placeholder on the site says which photo to take.
//  It is also used as the photo description for blind visitors, so take a photo that matches it.
// ─────────────────────────────────────────────────────────────

export const photos: Record<string, string | null> = {
  "home.hero": "/photos/taghazout-road-car.jpg",

  "pack.surf": null,
  "pack.family": null,
  "pack.roadtrip": null,

  "airport.hero": null,
  "airport.section1": null,

  "taghazout.hero": "/photos/taghazout-road-car.jpg",
  "taghazout.section1": null,
  "taghazout.section2": null,

  "noDeposit.hero": null,
  "noDeposit.section2": null,

  "automatic.hero": null,
  "automatic.section1": null,

  "about.hero": null,
};

export function photo(key: string): string | null {
  return photos[key] ?? null;
}
