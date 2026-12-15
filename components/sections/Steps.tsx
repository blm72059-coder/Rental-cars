export function Steps({ steps, note }: { steps: { title: string; text: string }[]; note: string }) {
  return (
    <>
      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:flex-col">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-atlantic font-display text-xl font-semibold text-atlantic"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl">
                <span className="sr-only">{i + 1}. </span>
                {s.title}
              </h3>
              <p className="mt-1 text-ink-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 rounded-xl border-l-4 border-atlantic bg-shell px-4 py-3 font-bold">{note}</p>
    </>
  );
}
