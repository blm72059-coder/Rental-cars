import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cars } from "@/data/cars";
import { business } from "@/data/business";
import { fmt, getDict, href, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { money } from "@/lib/format";
import { bookUrl } from "@/lib/links";
import { whatsappUrl } from "@/lib/whatsapp";
import { ruleText } from "@/lib/rules";
import { Shell } from "@/components/layout/Shell";
import { carName, CarBadges, depositText } from "@/components/sections/CarCard";
import { basePrice } from "@/lib/booking";
import { gearboxLabel, fuelLabel, tierRows } from "@/lib/carInfo";
import { complete } from "@/lib/missing";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Fill } from "@/components/ui/ToAdd";
import { ViewCar } from "@/components/tracking/ViewCar";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => cars.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = l as Locale;
  const car = cars.find((c) => c.slug === slug);
  if (!car) return {};
  const t = getDict(lang);
  const name = carName(car, t);
  return pageMeta(lang, `/cars/${slug}`, t.pages.car.metaTitle, t.pages.car.metaDescription, {
    car: name,
    price: money(basePrice(car), lang),
    gearbox: `${gearboxLabel(car, t)}, ${fuelLabel(car, t)}`,
    seats: car.seats ? fmt(t.common.seats, { n: car.seats }) : "",
  });
}

export default async function CarPage({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = l as Locale;
  const car = cars.find((c) => c.slug === slug);
  if (!car) notFound();
  const t = getDict(lang);
  const p = t.pages.car;
  const name = carName(car, t);
  const code = `CAR-${car.slug.toUpperCase()}`.slice(0, 20);
  const yesNo = (v: boolean | null) => (v === null ? null : v ? p.yes : p.no);
  const specs = complete<[string, string | number | null]>(
    [
      [p.year, car.year],
      [p.gearbox, gearboxLabel(car, t)],
      [p.fuel, fuelLabel(car, t)],
      [p.seats, car.seats],
      [p.doors, car.doors],
      [p.luggage, car.luggage],
      [p.airCon, yesNo(car.airCon)],
    ],
    ([, v]) => (v === null ? null : String(v)),
  );
  const included = complete<[string, string | null]>(
    [
      [t.home.includes.insurance, ruleText("insurance", lang)],
      [t.home.includes.mileage, ruleText("mileage", lang)],
      [t.home.includes.fuel, ruleText("fuel", lang)],
      [t.home.includes.delivery, t.home.includes.deliveryText],
    ],
    ([, v]) => v,
  );
  const rows = tierRows(car, t, lang);
  const price = basePrice(car);
  const waText = fmt(t.common.waCar, { car: `${name} (${gearboxLabel(car, t)}, ${fuelLabel(car, t)})` });

  return (
    <Shell lang={lang} t={t} path={`/cars/${car.slug}`} code={code} waText={waText}>
      <ViewCar slug={car.slug} price={price} currency={business.currency} />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:px-6 md:pt-10">
        <p>
          <Link href={href(lang, "/cars")}>← {p.back}</Link>
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <Photo
            src={car.photo}
            alt={car.photoAlt?.[lang] ?? ""}
            placeholder={name}
            panelLabel={name}
            placeholderTitle={t.common.photoToAdd}
            ratio="4/3"
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="rounded-[1.75rem] shadow-soft"
          />
          <div>
            <h1 className="text-4xl font-semibold md:text-5xl">
              {name}
            </h1>
            <div className="mt-4">
              <CarBadges car={car} t={t} size="lg" />
            </div>
            {car.note && <p className="mt-3 text-lg text-ink-soft">{car.note[lang]}</p>}
            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-shell p-5">
              {rows.length ? (
                rows.map((r) => (
                  <div key={r.label} className="col-span-2 flex items-baseline justify-between gap-3 border-b border-ink/10 pb-2 last:border-0 last:pb-0">
                    <dt className="text-ink-soft">{r.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-semibold">{r.price}</span> <span className="text-ink-soft">{t.common.perDay}</span>
                    </dd>
                  </div>
                ))
              ) : (
                <div className="col-span-2">
                  <dt className="text-ink-soft">{t.common.pricePerDay}</dt>
                  <dd className="font-bold">{t.common.askWhatsapp}</dd>
                </div>
              )}
              <div className="col-span-2 flex items-baseline justify-between gap-3 border-t border-ink/15 pt-3">
                <dt className="text-ink-soft">{t.common.refundableDeposit}</dt>
                <dd className={car.deposit === null ? "font-bold" : "font-display text-2xl font-semibold"}>{depositText(car, t, lang)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[0.95rem] text-ink-soft">{p.priceNote}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href={bookUrl(lang, code, { car: car.slug })} className="btn-book">
                {p.bookCta}
              </Link>
              <a href={whatsappUrl(waText, code)} target="_blank" rel="noopener" data-track="whatsapp" data-car={car.slug} className="btn-quiet">
                <Icon name="whatsapp" /> {p.waAsk}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <section aria-labelledby="specs">
            <h2 id="specs" className="text-3xl">{p.specs}</h2>
            <dl className="mt-4 divide-y divide-ink/10 rounded-2xl bg-shell px-5">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="text-right font-bold"><Fill value={value} label={label.toLowerCase()} /></dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="included">
            <h2 id="included" className="text-3xl">{p.includedTitle}</h2>
            <dl className="mt-4 space-y-4">
              {included.map(([label, value]) => (
                <div key={label}>
                  <dt className="flex items-center gap-3 font-bold">
                    <Icon name="check" className="h-6 w-6 shrink-0 text-argan" />
                    {label}
                  </dt>
                  <dd className="pl-9 text-ink-soft"><Fill value={value} label={label.toLowerCase()} /></dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </Shell>
  );
}
