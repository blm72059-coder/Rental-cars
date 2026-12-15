import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { fillRules } from "@/lib/rules";
import { Shell } from "@/components/layout/Shell";
import { PageHero } from "@/components/sections/PageHero";
import { Faq, faqJsonLd } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const p = getDict(lang).pages.faqPage;
  return pageMeta(lang, "/faq", p.metaTitle, p.metaDescription);
}

export default async function FaqPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const p = t.pages.faqPage;
  const groups = p.groups.map((g) => ({ ...g, items: g.items.map((f) => ({ q: f.q, a: fillRules(f.a, lang) })) }));
  return (
    <Shell lang={lang} t={t} path="/faq" code="FAQ">
      <JsonLd data={faqJsonLd(groups.flatMap((g) => g.items))} />
      <PageHero title={p.h1} lead={p.lead} photoTitle={t.common.photoToAdd} />
      <div className="mx-auto max-w-4xl space-y-12 px-4 pb-16 md:px-6">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-4 text-3xl">{g.title}</h2>
            <Faq items={g.items} />
          </section>
        ))}
      </div>
      <FinalCta lang={lang} t={t} code="FAQ" />
    </Shell>
  );
}
