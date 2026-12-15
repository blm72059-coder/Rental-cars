"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export function ViewCar({ slug, price, currency }: { slug: string; price: number | null; currency: string }) {
  useEffect(() => {
    track("view_car", { page: "CAR", car: slug, total_price: price, currency });
  }, [slug, price, currency]);
  return null;
}
