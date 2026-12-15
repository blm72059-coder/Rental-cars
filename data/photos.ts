// ─────────────────────────────────────────────────────────────
//  PAGE PHOTOS (car photos are in cars.ts)
//  1. Put the file in /public/photos/   e.g. /public/photos/airport-arrivals.jpg
//  2. Replace null with its path:        "/photos/airport-arrivals.jpg"
//  The text shown on each placeholder on the site says which photo to take.
//  It is also used as the photo description for blind visitors, so take a photo that matches it.
// ─────────────────────────────────────────────────────────────

export const photos: Record<string, string | null> = {
  "home.hero": "/photos/taghazout-road-car.jpg",

  "pack.surf": "/photos/pack-surf.jpg",
  "pack.family": "/photos/pack-family.jpg",
  "pack.roadtrip": "/photos/pack-roadtrip.jpg",

  "airport.hero": "/photos/airport-hero.jpg",
  "airport.section1": null,

  "taghazout.hero": "/photos/taghazout-road-car.jpg",
  "taghazout.section1": "/photos/taghazout-sandero.jpg",
  "taghazout.section2": "/photos/taghazout-coast-road.jpg",

  "noDeposit.hero": "/photos/no-deposit-hero.jpg",
  "noDeposit.section2": null,

  "automatic.hero": "/photos/automatic-hero.jpg",
  "automatic.section1": null,

  "about.hero": null,
};

export function photo(key: string): string | null {
  return photos[key] ?? null;
}
