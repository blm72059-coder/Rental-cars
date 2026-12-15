import { Marked } from "@/components/ui/ToAdd";
import { complete } from "@/lib/missing";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-ink/15 rounded-2xl border border-ink/15 bg-shell">
      {complete(items, (f) => f.a).map((f) => (
        <details key={f.q} className="group px-4 md:px-6">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foam text-xl text-atlantic transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-ink-soft">
            <Marked text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** FAQ structured data. Questions whose answer is still [TO ADD] are left out. */
export function faqJsonLd(items: FaqItem[]) {
  const real = items.filter((f) => !f.a.includes("[TO ADD"));
  if (!real.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: real.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
