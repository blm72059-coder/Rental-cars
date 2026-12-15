import type { Metadata } from "next";
import { Fraunces, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { NotFoundContent } from "@/components/pages/NotFoundContent";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-fraunces", display: "swap" });
const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });

export const metadata: Metadata = { title: "404 · Page not found / Page introuvable", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fraunces.variable} ${atkinson.variable}`}>
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
