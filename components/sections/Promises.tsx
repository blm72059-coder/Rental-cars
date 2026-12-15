import { Icon, type IconName } from "@/components/ui/Icon";

const icons: IconName[] = ["tag", "plane", "shield", "chat"];

export function Promises({ items, title }: { items: { title: string; text: string }[]; title: string }) {
  return (
    <section aria-label={title} className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.title} className="flex gap-3.5 rounded-2xl border border-ink/10 bg-shell/60 p-4 sm:flex-col sm:gap-3 sm:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foam text-atlantic">
              <Icon name={icons[i % icons.length]} className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-sans text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-ink-soft">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
