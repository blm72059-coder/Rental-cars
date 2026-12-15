import type { Dict, Locale } from "@/lib/i18n";
import { ruleText } from "@/lib/rules";
import { Icon } from "@/components/ui/Icon";
import { Fill } from "@/components/ui/ToAdd";

export function Includes({ lang, t }: { lang: Locale; t: Dict }) {
  const L = t.home.includes;
  const rows: { label: string; value: string | null; key: string }[] = [
    { key: "insurance", label: L.insurance, value: ruleText("insurance", lang) },
    { key: "excess", label: L.excess, value: ruleText("excess", lang) },
    { key: "mileage", label: L.mileage, value: ruleText("mileage", lang) },
    { key: "fuel", label: L.fuel, value: ruleText("fuel", lang) },
    { key: "cancellation", label: L.cancellation, value: ruleText("cancellation", lang) },
    { key: "delivery", label: L.delivery, value: L.deliveryText },
  ];
  return (
    <dl className="grid gap-x-8 gap-y-5 md:grid-cols-2">
      {rows.map((r) => (
        <div key={r.key} className="flex gap-3 border-b border-ink/10 pb-5">
          <Icon name="check" className="mt-1 h-6 w-6 shrink-0 text-argan" />
          <div>
            <dt className="font-bold">{r.label}</dt>
            <dd className="mt-0.5 text-ink-soft">
              <Fill value={r.value} label={r.key} />
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
