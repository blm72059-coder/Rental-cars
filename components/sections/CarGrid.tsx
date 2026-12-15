"use client";

import { Children, useId, useState, type ReactNode } from "react";

type Item = { slug: string; gearbox: string; fuel: string };
type Option = { value: string; label: string };
type Labels = { label: string; gearbox: string; fuel: string; all: string; count: string; none: string };

/**
 * Car cards with two filters: gearbox (automatic / manual) and fuel (diesel / petrol).
 * The cards are rendered on the server and passed as children, in the same order as `items`.
 * Without JavaScript every car stays visible.
 */
export function CarGrid({
  items,
  gearboxes,
  fuels,
  labels,
  children,
}: {
  items: Item[];
  gearboxes: Option[];
  fuels: Option[];
  labels: Labels;
  children: ReactNode;
}) {
  const id = useId();
  const [gearbox, setGearbox] = useState("");
  const [fuel, setFuel] = useState("");
  const cards = Children.toArray(children);
  const visible = items.map((c) => (!gearbox || c.gearbox === gearbox) && (!fuel || c.fuel === fuel));
  const count = visible.filter(Boolean).length;

  const group = (name: string, legend: string, options: Option[], value: string, onChange: (v: string) => void) =>
    options.length > 1 && (
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="mb-2 w-full font-bold">{legend}</legend>
        {[{ value: "", label: labels.all }, ...options].map((o) => (
          <label key={o.value || "all"} className="cursor-pointer">
            <input
              type="radio"
              name={`${id}-${name}`}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-11 items-center rounded-full border-2 border-ink/20 bg-shell px-4 font-bold text-ink transition-colors peer-checked:border-atlantic peer-checked:bg-atlantic peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-atlantic hover:border-atlantic">
              {o.label}
            </span>
          </label>
        ))}
      </fieldset>
    );

  return (
    <div>
      {(gearboxes.length > 1 || fuels.length > 1) && (
        <div role="group" aria-label={labels.label} className="mb-6 flex flex-col gap-4 sm:flex-row sm:gap-10">
          {group("gearbox", labels.gearbox, gearboxes, gearbox, setGearbox)}
          {group("fuel", labels.fuel, fuels, fuel, setFuel)}
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        {labels.count.replace("{n}", String(count))}
      </p>
      {count === 0 && <p className="mb-4 text-lg">{labels.none}</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => (
          <div key={items[i]?.slug ?? i} hidden={!visible[i]} className="flex [&>*]:w-full">
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
