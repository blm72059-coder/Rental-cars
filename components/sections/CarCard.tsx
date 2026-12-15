import Link from "next/link";
import type { Car } from "@/data/types";
import { href, fmt, type Dict, type Locale } from "@/lib/i18n";
import { money } from "@/lib/format";
import { bookUrl } from "@/lib/links";
import { basePrice } from "@/lib/booking";
import { cars } from "@/data/cars";
import { fuelLabel, gearboxLabel, tierRows } from "@/lib/carInfo";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";

/**
 * Car name for headings. When two cars share a model (the two Dacia Logans),
 * the gearbox is added: "Dacia Logan Automatic", "Dacia Logan Manual".
 */
export function carName(car: Car, t: Pick<Dict, "common">): string {
  const twin = cars.some((c) => c !== car && c.model === car.model);
  return twin ? `${car.model} ${gearboxLabel(car, t)}` : car.model;
}

/** Gearbox and fuel, always visible. The automatic label is highlighted so the two Logans are never confused. */
export function CarBadges({ car, t, size = "md" }: { car: Car; t: Dict; size?: "md" | "lg" }) {
  const pad = size === "lg" ? "px-3.5 py-1.5 text-base" : "px-3 py-1 text-[0.95rem]";
  return (
    <ul className="flex flex-wrap gap-2" aria-label={`${t.pages.car.gearbox}, ${t.pages.car.fuel}`}>
      <li className={`inline-flex items-center gap-1.5 rounded-full font-bold ${pad} ${car.gearbox === "automatic" ? "bg-atlantic text-white" : "bg-foam text-ink"}`}>
        <Icon name="gear" className="h-5 w-5" />
        {gearboxLabel(car, t)}
      </li>
      <li className={`inline-flex items-center gap-1.5 rounded-full bg-sand font-bold text-ink ring-1 ring-ink/15 ${pad}`}>
        <Icon name="fuel" className="h-5 w-5 text-atlantic" />
        {fuelLabel(car, t)}
      </li>
      {car.seats && (
        <li className={`inline-flex items-center gap-1.5 rounded-full bg-sand text-ink ring-1 ring-ink/15 ${pad}`}>
          <Icon name="seat" className="h-5 w-5 text-atlantic" />
          {fmt(t.common.seats, { n: car.seats })}
        </li>
      )}
    </ul>
  );
}

/** Deposit text: "No deposit", the amount, or "Ask us on WhatsApp" when not set. */
export function depositText(car: Car, t: Dict, lang: Locale): string {
  if (car.deposit === null) return t.common.askWhatsapp;
  return car.deposit === 0 ? t.common.noDeposit : money(car.deposit, lang);
}

export function CarCard({ car, lang, t, code, place, level = "h3" }: { car: Car; lang: Locale; t: Dict; code: string; place?: string; level?: "h2" | "h3" }) {
  const H = level;
  const detailsHref = href(lang, `/cars/${car.slug}`);
  const name = carName(car, t);
  const price = basePrice(car);
  const rows = tierRows(car, t, lang);
  return (
    <article className="card lift flex flex-col overflow-hidden" data-gearbox={car.gearbox} data-fuel={car.fuel}>
      <Photo
        src={car.photo}
        alt={car.photoAlt?.[lang] ?? ""}
        placeholder={car.model}
        panelLabel={name}
        placeholderTitle={t.common.photoToAdd}
        ratio="16/10"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-5">
        <H className="text-xl">
          <Link href={detailsHref} className="text-ink no-underline hover:underline">
            {name}
          </Link>
        </H>
        <div className="mt-3">
          <CarBadges car={car} t={t} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-sand px-4 py-3">
          <div>
            <dt className="text-sm text-ink-soft">{rows[0] ? `${t.common.pricePerDay} · ${rows[0].label}` : t.common.pricePerDay}</dt>
            <dd className={price === null ? "font-bold" : "font-display text-2xl font-semibold"}>{price === null ? t.common.askWhatsapp : money(price, lang)}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">{t.common.refundableDeposit}</dt>
            <dd className={car.deposit === null ? "font-bold" : "font-display text-2xl font-semibold"}>{depositText(car, t, lang)}</dd>
          </div>
        </dl>
        {rows.length > 1 && (
          <p className="mt-2 text-[0.95rem] text-ink-soft">
            {rows.slice(1).map((r) => `${r.label}: ${r.price}`).join(" · ")}
          </p>
        )}
        <div className="mt-5 flex flex-1 items-end gap-3">
          <Link href={bookUrl(lang, code, { car: car.slug, place })} className="btn-book flex-1">
            {t.common.book}
          </Link>
          <Link href={detailsHref} className="btn-quiet" aria-label={`${t.common.moreDetails}: ${name}, ${gearboxLabel(car, t)}, ${fuelLabel(car, t)}`}>
            {t.common.moreDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
