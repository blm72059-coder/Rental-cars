import Link from "next/link";
import { cars } from "@/data/cars";
import { minDays, pickupPlaces } from "@/lib/booking";
import type { Car } from "@/data/types";
import type { PackId } from "@/data/packs";
import { getDict, href, type Locale } from "@/lib/i18n";
import { Shell } from "@/components/layout/Shell";
import { PageHero } from "@/components/sections/PageHero";
import { SearchBox } from "@/components/sections/SearchBox";
import { Highlights } from "@/components/sections/Highlights";
import { Section } from "@/components/sections/Section";
import { CarList } from "@/components/sections/CarList";
import { Packs } from "@/components/sections/Packs";
import { DeliveryFees } from "@/components/sections/DeliveryFees";
import { Faq, faqJsonLd } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Photo } from "@/components/ui/Photo";
import { photo } from "@/data/photos";
import { Icon, type IconName } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";

export type LandingId = "airport" | "taghazout" | "noDeposit" | "automatic";

type Config = {
  path: string;
  code: string;
  place?: string;
  icons: IconName[];
  filter: (c: Car) => boolean;
  packs: PackId[];
  delivery?: string[];
  related: { path: string; key: "airport" | "taghazout" | "noDeposit" | "automatic" | "cars" }[];
};

export const landingConfig: Record<LandingId, Config> = {
  airport: {
    path: "/agadir-airport",
    code: "AIRPORT",
    place: "airport",
    icons: ["plane", "chat", "seat"],
    filter: () => true,
    packs: ["family", "roadtrip"],
    delivery: ["airport"],
    related: [
      { path: "/taghazout", key: "taghazout" },
      { path: "/automatic", key: "automatic" },
      { path: "/no-deposit", key: "noDeposit" },
      { path: "/cars", key: "cars" },
    ],
  },
  taghazout: {
    path: "/taghazout",
    code: "TGZ",
    place: "taghazout",
    icons: ["wave", "gear", "check"],
    filter: () => true,
    packs: ["surf"],
    delivery: ["taghazout", "tamraght"],
    related: [
      { path: "/agadir-airport", key: "airport" },
      { path: "/no-deposit", key: "noDeposit" },
      { path: "/cars", key: "cars" },
    ],
  },
  noDeposit: {
    path: "/no-deposit",
    code: "NODEP",
    icons: ["shield", "tag", "check"],
    // Cars with no deposit at all (deposit set to 0 in data/cars.ts).
    filter: (c) => c.deposit === 0,
    packs: [],
    related: [
      { path: "/agadir-airport", key: "airport" },
      { path: "/taghazout", key: "taghazout" },
      { path: "/cars", key: "cars" },
    ],
  },
  automatic: {
    path: "/automatic",
    code: "AUTO",
    icons: ["gear", "plane", "chat"],
    filter: (c) => c.gearbox === "automatic",
    packs: [],
    delivery: ["airport", "agadir", "taghazout", "tamraght"],
    related: [
      { path: "/agadir-airport", key: "airport" },
      { path: "/no-deposit", key: "noDeposit" },
      { path: "/cars", key: "cars" },
    ],
  },
};

export function LandingPage({ id, lang }: { id: LandingId; lang: Locale }) {
  const t = getDict(lang);
  const c = landingConfig[id];
  const L = t.landing[id];
  const list = cars.filter(c.filter);
  const relatedLabel = { airport: t.nav.airport, taghazout: t.nav.taghazout, noDeposit: t.nav.noDeposit, automatic: t.nav.automatic, cars: t.nav.cars };

  return (
    <Shell lang={lang} t={t} path={c.path} code={c.code} waText={L.waText} place={c.place}>
      <JsonLd data={faqJsonLd(L.faq)} />

      <PageHero eyebrow={L.eyebrow} title={L.h1} lead={L.lead} photo={L.heroPhoto} photoSrc={photo(`${id}.hero`)} photoTitle={t.common.photoToAdd}>
        <SearchBox
          action={href(lang, "/book")}
          places={pickupPlaces.map((p) => ({ id: p.id, name: p.name[lang] }))}
          defaultPlace={c.place}
          labels={t.search}
          page={c.code}
          minDays={minDays}
        />
      </PageHero>

      <Highlights items={L.highlights} label={t.pages.landing.inShort} icons={c.icons} />

      {L.sections.map((s, i) => (
        <Section key={s.title} id={`s${i}`} title={s.title} tone={i % 2 === 0 ? "shell" : "sand"}>
          <div className={s.photo ? "grid gap-8 md:grid-cols-2 md:items-center" : ""}>
            <div className={`max-w-2xl space-y-4 text-lg ${s.photo && i % 2 === 1 ? "md:order-2" : ""}`}>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul className="space-y-2 pt-1">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-2.5">
                      <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {s.photo && (
              <Photo
                src={photo(`${id}.section${i + 1}`)}
                alt={s.photo}
                placeholder={s.photo}
                placeholderTitle={t.common.photoToAdd}
                ratio="4/3"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="rounded-[1.5rem]"
              />
            )}
          </div>
        </Section>
      ))}

      <Section id="cars" title={L.carsTitle} lead={L.carsLead} tone="shell">
        {list.length ? (
          <CarList list={list} lang={lang} t={t} code={c.code} place={c.place} />
        ) : (
          <p>{t.pages.cars.empty}</p>
        )}
      </Section>

      {c.delivery && (
        <Section id="delivery" title={t.pages.landing.deliveryTitle}>
          <DeliveryFees lang={lang} t={t} highlight={c.delivery} />
        </Section>
      )}

      {c.packs.length > 0 && (
        <Section id="packs" title={t.home.packsTitle} lead={t.home.packsLead} tone="foam">
          <Packs lang={lang} t={t} code={c.code} only={c.packs} />
        </Section>
      )}

      <Section id="faq" title={t.home.faqTitle} tone="shell">
        <Faq items={L.faq} />
        <nav aria-label={t.pages.landing.otherPages} className="mt-8">
          <p className="font-bold">{t.pages.landing.otherPages}</p>
          <ul className="mt-2 flex flex-wrap gap-3">
            {c.related.map((r) => (
              <li key={r.path}>
                <Link href={href(lang, r.path)} className="btn-quiet !min-h-11">
                  {relatedLabel[r.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <div className="bg-shell pb-4">
        <FinalCta lang={lang} t={t} code={c.code} title={L.ctaTitle} text={L.ctaText} waText={L.waText} place={c.place} />
      </div>
    </Shell>
  );
}
