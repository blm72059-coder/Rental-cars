import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  photo?: string;
  /** Real photo path, from data/photos.ts */
  photoSrc?: string | null;
  photoTitle: string;
  children?: ReactNode;
};

/** Hero for landing pages: headline, short text, optional search box, large photo. */
export function PageHero({ eyebrow, title, lead, photo, photoSrc = null, photoTitle, children }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#9cc6c4]/30 blur-3xl" />
      <div className={`mx-auto grid max-w-6xl gap-8 px-4 pb-6 pt-8 md:px-6 md:pt-14 ${photo ? "lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12" : ""}`}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 text-[2.1rem] font-semibold sm:text-5xl lg:text-[3.2rem]">{title}</h1>
          {lead && <p className="mt-4 max-w-xl text-lg text-ink-soft md:text-xl">{lead}</p>}
          {children && <div className="mt-6 max-w-xl">{children}</div>}
        </div>
        {photo && (
          <Photo
            src={photoSrc}
            alt={photo}
            placeholder={photo}
            placeholderTitle={photoTitle}
            ratio="4/3"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="rounded-[1.75rem] shadow-soft"
          />
        )}
      </div>
    </section>
  );
}
