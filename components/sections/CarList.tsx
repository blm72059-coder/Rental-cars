import type { Car } from "@/data/types";
import type { Dict, Locale } from "@/lib/i18n";
import { CarCard } from "./CarCard";
import { CarGrid } from "./CarGrid";

/** Car cards with the gearbox and fuel filters. */
export function CarList({ list, lang, t, code, place, level }: { list: Car[]; lang: Locale; t: Dict; code: string; place?: string; level?: "h2" | "h3" }) {
  const uniq = <T,>(xs: T[]) => [...new Set(xs)];
  const gearOrder = ["automatic", "manual"] as const;
  const gearboxes = gearOrder
    .filter((g) => list.some((c) => c.gearbox === g))
    .map((g) => ({ value: g, label: g === "manual" ? t.common.manual : t.common.automatic }));
  const fuels = uniq(list.map((c) => c.fuel)).map((f) => ({ value: f, label: t.common.fuels[f] }));
  return (
    <CarGrid
      items={list.map((c) => ({ slug: c.slug, gearbox: c.gearbox, fuel: c.fuel }))}
      gearboxes={gearboxes}
      fuels={fuels}
      labels={t.common.filters}
    >
      {list.map((car) => (
        <CarCard key={car.slug} car={car} lang={lang} t={t} code={code} place={place} level={level} />
      ))}
    </CarGrid>
  );
}
