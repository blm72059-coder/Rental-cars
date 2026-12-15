import Link from "next/link";
import type { Car } from "@/data/types";
import { href, fmt, type Dict, type Locale } from "@/lib/i18n";
import { money } from "@/lib/format";
import { bookUrl } from "@/lib/links";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Fill, ToAdd } from "@/components/ui/ToAdd";

export function carName(car: Car, t: Dict): string {
  if (car.model) return car.year ? `${car.model} (${car.year})` : car.model;
  return `[TO ADD: car model] · ${car.category ? t.categories[car.category] : ""} (${car.slug})`;
}

export function CarCard({ car, lang, t, code, place, level = "h3" }: { car: Car; lang: Locale; t: Dict; code: string; place?: string; level?: "h2" | "h3" }) {
  const H = level;
  const gearbox = car.gearbox ? (car.gearbox === "manual" ? t.common.manual : t.common.automatic) : null;
  const detailsHref = href(lang, `/cars/${car.slug}`);
  const label = car.model ?? (car.category ? t.categories[car.category] : "");
  return (
    <article className="card lift flex flex-col overflow-hidden">
      <Photo
        src={car.photo}
        alt={car.photoAlt?.[lang] ?? car.model ?? ""}
        placeholder={car.model ?? (car.category ? t.categories[car.category] : "car")}
        placeholderTitle={t.common.photoToAdd}
        ratio="16/10"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-5">
        <H className="text-xl">
          <Link href={detailsHref} className="text-ink no-underline hover:underline">
            {car.model ? carName(car, t) : <><ToAdd label="car model" /> <span className="text-ink-soft">{label}</span></>}
          </Link>
        </H>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-ink-soft">
          <li className="flex items-center gap-1.5">
            <Icon name="gear" className="h-5 w-5 text-atlantic" />
            <Fill value={gearbox} label="gearbox" />
          </li>
          <li className="flex items-center gap-1.5">
            <Icon name="seat" className="h-5 w-5 text-atlantic" />
            {car.seats ? fmt(t.common.seats, { n: car.seats }) : <ToAdd label="seats" />}
          </li>
        </ul>
        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-sand px-4 py-3">
          <div>
            <dt className="text-sm text-ink-soft">{t.common.pricePerDay}</dt>
            <dd className="font-display text-2xl font-semibold">{car.pricePerDay === null ? <ToAdd /> : money(car.pricePerDay, lang)}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">{t.common.refundableDeposit}</dt>
            <dd className="font-display text-2xl font-semibold">{car.deposit === null ? <ToAdd /> : money(car.deposit, lang)}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-1 items-end gap-3">
          <Link href={bookUrl(lang, code, { car: car.slug, place })} className="btn-book flex-1">
            {t.common.book}
          </Link>
          <Link href={detailsHref} className="btn-quiet" aria-label={`${t.common.moreDetails}: ${label}`}>
            {t.common.moreDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
