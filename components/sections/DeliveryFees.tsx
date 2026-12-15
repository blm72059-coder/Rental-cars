import { places } from "@/data/places";
import type { Dict, Locale } from "@/lib/i18n";
import { money } from "@/lib/format";
import { ToAdd } from "@/components/ui/ToAdd";

export function DeliveryFees({ lang, t, highlight = [] }: { lang: Locale; t: Dict; highlight?: string[] }) {
  const L = t.pages.landing;
  return (
    <div>
      <p className="max-w-2xl text-ink-soft">{L.deliveryLead}</p>
      <table className="mt-4 w-full max-w-xl overflow-hidden rounded-2xl bg-shell text-left">
        <thead>
          <tr className="border-b border-ink/15">
            <th scope="col" className="px-4 py-3">{L.placeCol}</th>
            <th scope="col" className="px-4 py-3 text-right">{L.feeCol}</th>
          </tr>
        </thead>
        <tbody>
          {places.map((p) => (
            <tr key={p.id} className={`border-b border-ink/10 last:border-0 ${highlight.includes(p.id) ? "bg-foam/70 font-bold" : ""}`}>
              <th scope="row" className="px-4 py-3 font-normal">{p.name[lang]}</th>
              <td className="px-4 py-3 text-right">
                {p.fee === null ? <ToAdd label="fee" /> : p.fee === 0 ? L.free : money(p.fee, lang)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
