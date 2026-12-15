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
      streetAddress: business.address,
      addressLocality: business.city,
      addressCountry: business.country,
    };
  if (business.mapsUrl) data.hasMap = business.mapsUrl;
  if (business.instagram) data.sameAs = [business.instagram];
  return data;
}
