import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Open_Sans, Atkinson_Hyperlegible } from "next/font/google";
import "../globals.css";
import { isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { siteName } from "@/lib/format";
import { consentDefaultScript } from "@/components/tracking/Consent";

// Headings: Open Sans, close to the lettering of the HAYFA CARS logo.
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-open-sans",
  display: "swap",
});
const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName(),
  openGraph: { type: "website", siteName: siteName() },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f3f6f9",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${openSans.variable} ${atkinson.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
