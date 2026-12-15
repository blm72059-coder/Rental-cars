import Image from "next/image";
import { showMissing } from "@/lib/missing";

type Props = {
  src: string | null;
  alt: string;
  /** What photo to take, shown on the placeholder until a real photo is added. */
  placeholder: string;
  placeholderTitle: string;
  ratio?: "4/3" | "16/10" | "3/2" | "1/1" | "16/9";
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Shown on the plain panel visitors see while the photo is missing, e.g. the car model. */
  panelLabel?: string;
};

export function Photo({ src, alt, placeholder, placeholderTitle, ratio = "4/3", sizes = "100vw", priority, className = "", panelLabel }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="object-cover" />
      </div>
    );
  }
  // Visitors: a calm decorative panel, never a fake or borrowed photo.
  if (!showMissing) {
    return (
      <div aria-hidden="true" className={`photo-ph relative flex items-center justify-center overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
        <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 w-full text-shell/50" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 22c10 0 10-6 20-6s10 6 20 6 10-6 20-6 10 6 20 6 10-6 20-6 10 6 20 6v18H0Z" />
        </svg>
        {panelLabel && <span className="relative px-6 text-center font-display text-2xl font-semibold text-ink/70">{panelLabel}</span>}
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${placeholderTitle}: ${placeholder}`}
      className={`photo-ph relative flex items-end overflow-hidden ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute right-4 top-4 h-9 w-9 text-ink/35">
        <path fill="currentColor" d="M8 12h8l3-4h10l3 4h8a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Zm16 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z" />
      </svg>
      <p aria-hidden="true" className="m-3 rounded-lg bg-shell/90 px-3 py-2 text-[0.95rem] leading-snug text-ink">
        <span className="todo mr-1 not-italic">{placeholderTitle.toUpperCase()}</span> {placeholder}
      </p>
    </div>
  );
}
