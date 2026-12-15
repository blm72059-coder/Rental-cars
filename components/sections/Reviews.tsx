import { reviews, reviewsLink } from "@/data/reviews";
import type { Dict } from "@/lib/i18n";
import { Section } from "./Section";

/** Hidden until real reviews are added in data/reviews.ts. */
export function Reviews({ t }: { t: Dict }) {
  if (reviews.length === 0) return null;
  return (
    <Section id="reviews" title={t.home.reviewsTitle} tone="shell">
      <ul className="grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <li key={`${r.author}-${r.date}`} className="rounded-2xl bg-sand p-5">
            <blockquote lang={r.lang}>
              <p>“{r.text}”</p>
            </blockquote>
            <p className="mt-3 font-bold">
              {r.author}
              {r.from ? `, ${r.from}` : ""}
            </p>
            <p className="text-sm text-ink-soft">
              {r.source} · {r.date}
            </p>
          </li>
        ))}
      </ul>
      {reviewsLink && (
        <p className="mt-6">
          <a href={reviewsLink} target="_blank" rel="noopener">
            {t.home.reviewsLink}
          </a>
        </p>
      )}
    </Section>
  );
}
