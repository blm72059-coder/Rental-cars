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
import { carName } from "@/components/sections/CarCard";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { Fill, Marked, ToAdd } from "@/components/ui/ToAdd";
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
    price: money(car.pricePerDay, lang),
    gearbox: car.gearbox ? (car.gearbox === "manual" ? t.common.manual : t.common.automatic) : "",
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
  const specs: [string, string | number | null][] = [
    [p.year, car.year],
    [p.gearbox, car.gearbox ? (car.gearbox === "manual" ? t.common.manual : t.common.automatic) : null],
    [p.category, car.category ? t.categories[car.category] : null],
    [p.seats, car.seats],
    [p.doors, car.doors],
    [p.luggage, car.luggage],
    [p.fuel, car.fuel ? p.fuels[car.fuel] : null],
    [p.airCon, yesNo(car.airCon)],
  ];
  const included: [string, string | null][] = [
    [t.home.includes.insurance, ruleText("insurance", lang)],
    [t.home.includes.mileage, ruleText("mileage", lang)],
    [t.home.includes.fuel, ruleText("fuel", lang)],
  ];
  const waText = fmt(t.common.waCar, { car: car.model ?? car.slug });

  return (
    <Shell lang={lang} t={t} path={`/cars/${car.slug}`} code={code} waText={waText}>
      <ViewCar slug={car.slug} price={car.pricePerDay} currency={business.currency} />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:px-6 md:pt-10">
        <p>
          <Link href={href(lang, "/cars")}>← {p.back}</Link>
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <Photo
            src={car.photo}
            alt={car.photoAlt?.[lang] ?? name}
            placeholder={car.model ?? (car.category ? t.categories[car.category] : car.slug)}
            placeholderTitle={t.common.photoToAdd}
            ratio="4/3"
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="rounded-[1.75rem] shadow-soft"
          />
          <div>
            <h1 className="text-4xl font-semibold md:text-5xl">
              <Marked text={car.model ? name : `[TO ADD: car model]`} />
            </h1>
            {car.note && <p className="mt-3 text-lg text-ink-soft">{car.note[lang]}</p>}
            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-shell p-5">
              <div>
                <dt className="text-ink-soft">{t.common.pricePerDay}</dt>
                <dd className="font-display text-3xl font-semibold">{car.pricePerDay === null ? <ToAdd /> : money(car.pricePerDay, lang)}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">{t.common.refundableDeposit}</dt>
                <dd className="font-display text-3xl font-semibold">{car.deposit === null ? <ToAdd /> : money(car.deposit, lang)}</dd>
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
                  <dd className="text-right font-bold"><Fill value={value} /></dd>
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
