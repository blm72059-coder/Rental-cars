import { business } from "@/data/business";
import { siteUrl } from "./site";

/** LocalBusiness (AutoRental) structured data, built ONLY from real data. */
export function businessJsonLd() {
  if (!business.name) return null; // nothing to say until the name is set
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: business.name,
    url: siteUrl,
    areaServed: ["Agadir", "Taghazout", "Tamraght"],
  };
  if (business.phoneDisplay) data.telephone = business.phoneDisplay;
  if (business.email) data.email = business.email;
  if (business.address)
    data.address = {
      "@type": "PostalAddress",
      streetAddress: business.address.replace(/,?\s*Agadir\s*\d*\s*$/i, ""),
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressCountry: business.country,
    };
  if (business.mapsUrl) data.hasMap = business.mapsUrl;
  if (business.geo) data.geo = { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng };
  const sameAs = [business.instagram, business.facebook, business.tiktok].filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}
