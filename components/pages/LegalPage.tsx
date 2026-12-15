import { getDict, type Locale } from "@/lib/i18n";
import { fillAll } from "@/lib/rules";
import { complete } from "@/lib/missing";
import { Shell } from "@/components/layout/Shell";
import { Marked } from "@/components/ui/ToAdd";
import { Icon } from "@/components/ui/Icon";

export type LegalId = "terms" | "privacy" | "cookies";

export function LegalPage({ id, lang }: { id: LegalId; lang: Locale }) {
  const t = getDict(lang);
  const doc = t.pages.legal[id];
  return (
    <Shell lang={lang} t={t} path={`/${id}`} code="LEGAL">
      <article className="mx-auto max-w-3xl px-4 pb-16 pt-8 md:px-6 md:pt-12">
        <h1 className="text-4xl font-semibold md:text-5xl">{doc.h1}</h1>
        <p role="note" className="mt-6 flex gap-3 rounded-2xl border-2 border-dashed border-error bg-todo px-4 py-3 font-bold">
          <Icon name="alert" className="mt-0.5 h-6 w-6 shrink-0 text-error" />
          {t.pages.legal.draft}
        </p>
        {doc.sections
          .map((s) => ({ ...s, paragraphs: complete(s.paragraphs.map((p) => fillAll(p, lang)), (p) => p) }))
          .filter((s) => s.paragraphs.length > 0)
          .map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-2xl">{s.title}</h2>
            <div className="mt-3 space-y-3">
              {s.paragraphs.map((para) => (
                <p key={para}>
                  <Marked text={para} />
                </p>
              ))}
            </div>
          </section>
          ))}
      </article>
    </Shell>
  );
}
