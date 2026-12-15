import type { ReactNode } from "react";

type Props = {
  id?: string;
  title: string;
  lead?: ReactNode;
  eyebrow?: string;
  tone?: "sand" | "shell" | "foam";
  children: ReactNode;
  className?: string;
};

const tones = { sand: "bg-sand", shell: "bg-shell wave-top", foam: "bg-foam wave-top" };

export function Section({ id, title, lead, eyebrow, tone = "sand", children, className = "" }: Props) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`${tones[tone]} py-14 md:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 id={headingId} className="text-3xl md:text-4xl">
          {title}
        </h2>
        {lead && <p className="mt-3 max-w-2xl text-lg text-ink-soft">{lead}</p>}
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}
