import type { Metadata } from "next";
import { Open_Sans, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { NotFoundContent } from "@/components/pages/NotFoundContent";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["700"], variable: "--font-open-sans", display: "swap" });
const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });

export const metadata: Metadata = { title: "404 · Page not found / Page introuvable", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${openSans.variable} ${atkinson.variable}`}>
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
