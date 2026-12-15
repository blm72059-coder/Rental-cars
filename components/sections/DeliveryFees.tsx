import { places } from "@/data/places";
import type { Place } from "@/data/types";
import type { Dict, Locale } from "@/lib/i18n";
import { money } from "@/lib/format";

export function DeliveryFees({ lang, t, highlight = [] }: { lang: Locale; t: Dict; highlight?: string[] }) {
  const L = t.pages.landing;
  const local = places.filter((p) => p.pickup);
  const oneWay = places.filter((p) => !p.pickup && p.return);
  const fee = (p: Place) => (p.fee === null ? t.common.askWhatsapp : p.fee === 0 ? L.free : money(p.fee, lang));
  const table = (list: Place[], caption: string) => (
    <table className="mt-4 w-full max-w-xl overflow-hidden rounded-2xl bg-shell text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-ink/15">
          <th scope="col" className="px-4 py-3">{L.placeCol}</th>
          <th scope="col" className="px-4 py-3 text-right">{L.feeCol}</th>
        </tr>
      </thead>
      <tbody>
        {list.map((p) => (
          <tr key={p.id} className={`border-b border-ink/10 last:border-0 ${highlight.includes(p.id) ? "bg-foam/70 font-bold" : ""}`}>
            <th scope="row" className="px-4 py-3 font-normal">{p.name[lang]}</th>
            <td className="px-4 py-3 text-right">{fee(p)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="max-w-2xl text-ink-soft">{L.deliveryLead}</p>
        {table(local, L.deliveryTitle)}
      </div>
      {oneWay.length > 0 && (
        <div>
          <h3 className="font-sans text-xl font-bold">{L.oneWayTitle}</h3>
          <p className="mt-1 max-w-2xl text-ink-soft">{L.oneWayLead}</p>
          {table(oneWay, L.oneWayTitle)}
        </div>
      )}
    </div>
  );
}
