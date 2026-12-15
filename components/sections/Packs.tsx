import Link from "next/link";
import { packs } from "@/data/packs";
import { extras } from "@/data/extras";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { money } from "@/lib/format";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { ToAdd } from "@/components/ui/ToAdd";

export function Packs({ lang, t, only }: { lang: Locale; t: Dict; only?: string[] }) {
  const list = only ? packs.filter((p) => only.includes(p.id)) : packs;
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {list.map((p) => {
        const text = t.home.packs[p.id];
        const items = p.extras.map((id) => extras.find((e) => e.id === id)).filter((e) => !!e);
        const query = new URLSearchParams({ pack: p.id, place: p.place }).toString();
        return (
          <li key={p.id} className="card flex w-[82%] shrink-0 snap-start flex-col overflow-hidden min-[480px]:w-[60%] md:w-auto">
            <Photo
              src={null}
              alt=""
              placeholder={text.photo}
              placeholderTitle={t.common.photoToAdd}
              ratio="3/2"
              sizes="(min-width: 768px) 33vw, 82vw"
            />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-2xl">{text.title}</h3>
              <p className="mt-2 text-ink-soft">{text.text}</p>
              <p className="mt-4 font-bold">{t.home.packIncludes}:</p>
              <ul className="mt-1.5 space-y-1">
                {items.map((e) => (
                  <li key={e.id} className="flex items-start gap-2">
                    <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
                    <span>
                      {e.name[lang]} —{" "}
                      {e.price === null ? <ToAdd label="price" /> : `${money(e.price, lang)} ${e.per === "day" ? t.common.perDay : ""}`}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-1 items-end">
                <Link href={`${href(lang, "/book")}?${query}`} className="btn-book w-full">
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
