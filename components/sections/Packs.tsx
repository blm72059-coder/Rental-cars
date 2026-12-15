import Link from "next/link";
import { packs } from "@/data/packs";
import { places } from "@/data/places";
import { fmt, type Dict, type Locale } from "@/lib/i18n";
import { money } from "@/lib/format";
import { bookUrl } from "@/lib/links";
import { findCar, offeredExtras } from "@/lib/booking";
import { fuelLabel, gearboxLabel, lowestPrice } from "@/lib/carInfo";
import { Photo } from "@/components/ui/Photo";
import { photo } from "@/data/photos";
import { Icon } from "@/components/ui/Icon";

export function Packs({ lang, t, code, only }: { lang: Locale; t: Dict; code: string; only?: string[] }) {
  const list = only ? packs.filter((p) => only.includes(p.id)) : packs;
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {list.map((p) => {
        const text = t.home.packs[p.id];
        const car = findCar(p.car);
        const items = p.extras.map((id) => offeredExtras.find((e) => e.id === id)).filter((e) => !!e);
        const place = places.find((x) => x.id === p.place);
        const price = car ? lowestPrice(car) : null;
        // Pack photo first, then the car photo, then a labelled panel.
        const src = photo(`pack.${p.id}`) ?? car?.photo ?? null;
        const alt = photo(`pack.${p.id}`) ? text.photo : (car?.photoAlt?.[lang] ?? text.photo);
        return (
          <li key={p.id} className="card flex w-[82%] shrink-0 snap-start flex-col overflow-hidden min-[480px]:w-[60%] md:w-auto">
            <Photo src={src} alt={alt} placeholder={car?.model ?? text.photo} panelLabel={car?.model} placeholderTitle={t.common.photoToAdd} ratio="3/2" sizes="(min-width: 768px) 33vw, 82vw" />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-2xl">{text.title}</h3>
              <p className="mt-2 text-ink-soft">{text.text}</p>
              <p className="mt-4 font-bold">{t.home.packIncludes}:</p>
              <ul className="mt-1.5 space-y-1">
                {car && (
                  <li className="flex items-start gap-2">
                    <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
                    <span>
                      <strong>{car.model}</strong> ({gearboxLabel(car, t)}, {fuelLabel(car, t)}) —{" "}
                      {price === null ? t.common.askWhatsapp : fmt(t.common.fromPrice, { price: money(price, lang) })}
                    </span>
                  </li>
                )}
                {items.map((e) => (
                  <li key={e.id} className="flex items-start gap-2">
                    <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
                    <span>
                      {e.name[lang]} — {money(e.price, lang)} {e.per === "day" ? t.common.perDay : ""}
                    </span>
                  </li>
                ))}
                {place && place.fee === 0 && (
                  <li className="flex items-start gap-2">
                    <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
                    <span>{fmt(t.home.packFreeDelivery, { place: place.name[lang] })}</span>
                  </li>
                )}
              </ul>
              <div className="mt-5 flex flex-1 items-end">
                <Link href={bookUrl(lang, code, { pack: p.id, car: p.car, place: p.place })} className="btn-book w-full">
                  {t.home.packCta}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
