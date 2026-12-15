import { Icon, type IconName } from "@/components/ui/Icon";

export function Highlights({ items, label, icons }: { items: { title: string; text: string }[]; label: string; icons: IconName[] }) {
  return (
    <section aria-label={label} className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((h, i) => (
          <li key={h.title} className="flex gap-3.5 rounded-2xl border border-ink/10 bg-shell/60 p-4 md:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foam text-atlantic">
              <Icon name={icons[i % icons.length]} className="h-6 w-6" />
            </span>
            <div>
              <h2 className="font-sans text-lg font-bold">{h.title}</h2>
              <p className="mt-1 text-ink-soft">{h.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
