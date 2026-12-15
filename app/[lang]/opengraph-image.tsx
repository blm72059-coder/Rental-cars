import { ImageResponse } from "next/og";
import { business } from "@/data/business";
import { getDict, isLocale, locales } from "@/lib/i18n";

export const alt = "Car hire in Agadir";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Social sharing image, used by every page in this language. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDict(isLocale(lang) ? lang : "en");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6efe4", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 520, background: "#0e5e6f", display: "flex" }} />
        <div style={{ position: "absolute", right: 120, top: 90, width: 120, height: 120, borderRadius: 120, background: "#f3b25a", display: "flex" }} />
        <div style={{ fontSize: 34, color: "#5e6b3a", fontWeight: 700, letterSpacing: 4, display: "flex" }}>AGADIR · TAGHAZOUT · TAMRAGHT</div>
        <div style={{ fontSize: 76, color: "#12303a", fontWeight: 700, lineHeight: 1.1, maxWidth: 760, display: "flex" }}>{t.home.h1}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ background: "#b44a24", color: "#fff", fontSize: 34, fontWeight: 700, padding: "16px 36px", borderRadius: 60, display: "flex" }}>{t.common.requestBooking}</div>
          <div style={{ fontSize: 34, color: "#12303a", display: "flex" }}>{business.name ?? ""}</div>
        </div>
      </div>
    ),
    size,
  );
}
