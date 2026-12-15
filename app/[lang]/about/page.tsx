import type { Metadata } from "next";
import { business } from "@/data/business";
import { getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Shell } from "@/components/layout/Shell";
import { photo } from "@/data/photos";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { FinalCta } from "@/components/sections/FinalCta";
import { Icon } from "@/components/ui/Icon";
import { Fill, Marked } from "@/components/ui/ToAdd";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const p = getDict(lang).pages.about;
  return pageMeta(lang, "/about", p.metaTitle, p.metaDescription);
}

export default async function AboutPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const p = t.pages.about;
  return (
    <Shell lang={lang} t={t} path="/about" code="ABOUT">
      <PageHero title={p.h1} lead={p.lead} photo={p.photo} photoSrc={photo("about.hero")} photoTitle={t.common.photoToAdd} />
      <Section id="story" title={p.storyTitle} tone="shell">
        <p className="max-w-2xl text-lg">
          <Marked text={p.story} />
        </p>
      </Section>
      <Section id="how" title={p.howTitle}>
        <ul className="grid gap-4 md:grid-cols-2">
          {p.how.map((h) => (
            <li key={h} className="flex gap-3 rounded-2xl bg-shell p-4">
              <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-argan" />
              {h}
            </li>
          ))}
        </ul>
      </Section>
      <Section id="legal" title={p.legalTitle} tone="shell">
        <dl className="max-w-xl space-y-3">
          <div>
            <dt className="font-bold">{t.footer.licence}</dt>
            <dd><Fill value={business.licenceNumber} label="licence number" /></dd>
          </div>
          <div>
            <dt className="font-bold">{t.footer.operator}</dt>
            <dd><Fill value={business.legalOperator ?? business.name} label="legal operator" /></dd>
          </div>
          <div>
            <dt className="font-bold">{t.pages.contact.address}</dt>
            <dd><Fill value={business.address} label="address" /></dd>
          </div>
        </dl>
      </Section>
      <div className="bg-shell pb-4">
        <FinalCta lang={lang} t={t} code="ABOUT" />
      </div>
    </Shell>
  );
}
