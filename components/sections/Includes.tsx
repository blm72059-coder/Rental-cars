import type { Dict, Locale } from "@/lib/i18n";
import { ruleText } from "@/lib/rules";
import { Icon } from "@/components/ui/Icon";
import { Fill } from "@/components/ui/ToAdd";
import { complete } from "@/lib/missing";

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
      {complete(rows, (r) => r.value).map((r) => (
        <div key={r.key} className="border-b border-ink/10 pb-5">
          <dt className="flex items-center gap-3 font-bold">
            <Icon name="check" className="h-6 w-6 shrink-0 text-argan" />
            {r.label}
          </dt>
          <dd className="mt-0.5 pl-9 text-ink-soft">
            <Fill value={r.value} label={r.key} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
