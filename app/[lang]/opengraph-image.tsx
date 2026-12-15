import { readFile } from "node:fs/promises";
import { join } from "node:path";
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
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/logo-full.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3f6f9", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: -140, top: -140, width: 560, height: 560, borderRadius: 560, background: "#e3f3fc", display: "flex" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={300} height={196} style={{ position: "absolute", right: 72, top: 64 }} alt="" />
        <div style={{ fontSize: 34, color: "#00669e", fontWeight: 700, letterSpacing: 4, display: "flex" }}>AGADIR · TAGHAZOUT · TAMRAGHT</div>
        <div style={{ fontSize: 76, color: "#0a1f33", fontWeight: 700, lineHeight: 1.1, maxWidth: 680, display: "flex" }}>{t.home.h1}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ background: "#009be0", color: "#0a1f33", fontSize: 34, fontWeight: 700, padding: "16px 36px", borderRadius: 60, display: "flex" }}>{t.common.requestBooking}</div>
          <div style={{ fontSize: 34, color: "#0a1f33", display: "flex" }}>{business.name ?? ""}</div>
        </div>
      </div>
    ),
    size,
  );
}
