import type { Metadata } from "next";
import Link from "next/link";
import { cars } from "@/data/cars";
import { getDict, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Shell } from "@/components/layout/Shell";
import { PageHero } from "@/components/sections/PageHero";
import { CarCard } from "@/components/sections/CarCard";
import { FinalCta } from "@/components/sections/FinalCta";

type Props = { params: Promise<{ lang: string }> };
const code = "CARS";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const p = getDict(lang).pages.cars;
  return pageMeta(lang, "/cars", p.metaTitle, p.metaDescription);
}

export default async function CarsPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const p = t.pages.cars;
  return (
    <Shell lang={lang} t={t} path="/cars" code={code}>
      <PageHero title={p.h1} lead={p.lead} photoTitle={t.common.photoToAdd} />
      <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <p className="mb-6">
          <Link href={href(lang, "/automatic-suv")}>{p.linkAutoSuv}</Link>
        </p>
        {cars.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.slug} car={car} lang={lang} t={t} code={code} level="h2" />
            ))}
          </div>
        ) : (
          <p>{p.empty}</p>
        )}
      </div>
      <FinalCta lang={lang} t={t} code={code} />
    </Shell>
  );
}
