import type { Metadata } from "next";
import Link from "next/link";
import { cars } from "@/data/cars";
import { places } from "@/data/places";
import { alternates, fmt, getDict, href, type Locale } from "@/lib/i18n";
import { siteName } from "@/lib/format";
import { fillRules } from "@/lib/rules";
import { pageCodes } from "@/lib/whatsapp";
import { businessJsonLd } from "@/lib/schema";
import { Shell } from "@/components/layout/Shell";
import { SearchBox } from "@/components/sections/SearchBox";
import { Promises } from "@/components/sections/Promises";
import { CarCard } from "@/components/sections/CarCard";
import { Section } from "@/components/sections/Section";
import { Steps } from "@/components/sections/Steps";
import { Packs } from "@/components/sections/Packs";
import { Includes } from "@/components/sections/Includes";
import { Reviews } from "@/components/sections/Reviews";
import { Faq, faqJsonLd } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Photo } from "@/components/ui/Photo";
import { photo } from "@/data/photos";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const title = fmt(t.meta.homeTitle, { name: siteName() });
  return {
    title: { absolute: title },
    description: t.meta.homeDescription,
    alternates: alternates(lang, "/"),
    openGraph: { title, description: t.meta.homeDescription, locale: lang === "fr" ? "fr_FR" : "en_GB", url: href(lang, "/") },
  };
}

export default async function Home({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const code = pageCodes.home;
  const faq = t.faq.home.map((f) => ({ q: f.q, a: fillRules(f.a, lang) }));

  return (
    <Shell lang={lang} t={t} path="/" code={code}>
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={faqJsonLd(faq)} />

      {/* 1. Headline + search */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#f3b25a]/25 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-6 pt-8 md:px-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="eyebrow">{t.home.eyebrow}</p>
            <h1 className="mt-3 text-[2.15rem] font-semibold sm:text-5xl lg:text-[3.4rem]">{t.home.h1}</h1>
            <p className="mt-4 max-w-xl text-lg text-ink-soft md:text-xl">{t.home.lead}</p>
            <div className="mt-6 max-w-xl">
              <SearchBox
                action={href(lang, "/book")}
                places={places.map((p) => ({ id: p.id, name: p.name[lang] }))}
                labels={t.search}
                page={code}
              />
            </div>
          </div>
          <Photo
            src={photo("home.hero")}
            alt={t.home.heroPhoto}
            placeholder={t.home.heroPhoto}
            placeholderTitle={t.common.photoToAdd}
            ratio="4/3"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="rounded-[1.75rem] shadow-soft"
          />
        </div>
      </section>

      {/* 2. Four promises */}
      <Promises items={t.home.promises} title={t.home.promisesTitle} />

      {/* 3. Cars */}
      <Section id="cars" title={t.home.carsTitle} lead={t.home.carsLead} tone="shell">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.slice(0, 6).map((car) => (
            <CarCard key={car.slug} car={car} lang={lang} t={t} code={code} />
          ))}
        </div>
        {cars.length > 6 && (
          <p className="mt-8 text-center">
            <Link href={href(lang, "/cars")} className="btn-quiet">
              {t.common.seeAllCars}
            </Link>
          </p>
        )}
      </Section>

      {/* 4. How it works */}
      <Section id="steps" title={t.home.stepsTitle}>
        <Steps steps={t.home.steps} note={t.home.stepsNote} />
      </Section>

      {/* 5. Packs */}
      <Section id="packs" title={t.home.packsTitle} lead={t.home.packsLead} tone="foam">
        <Packs lang={lang} t={t} code={code} />
      </Section>

      {/* 6. What the price includes */}
      <Section id="includes" title={t.home.includesTitle} lead={t.home.includesLead}>
        <Includes lang={lang} t={t} />
      </Section>

      {/* 7. Reviews (hidden until real reviews exist) */}
      <Reviews t={t} />

      {/* 8. FAQ + final call to action */}
      <Section id="faq" title={t.home.faqTitle} tone="shell">
        <Faq items={faq} />
        <p className="mt-6">
          <Link href={href(lang, "/faq")}>{t.home.faqMore}</Link>
        </p>
      </Section>

      <div className="bg-shell pb-4">
        <FinalCta lang={lang} t={t} code={code} />
      </div>
    </Shell>
  );
}
