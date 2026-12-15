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
import { complete, hasMissing, showMissing } from "@/lib/missing";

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
  const legal = complete<[string, string | null]>(
    [
      [t.footer.operator, business.legalOperator ?? business.name],
      [t.footer.licence, business.licenceNumber],
      ["ICE", business.ice],
      ["RC", business.rc],
      [t.pages.contact.address, business.address],
    ],
    ([, v]) => v,
  );
  return (
    <Shell lang={lang} t={t} path="/about" code="ABOUT">
      <PageHero title={p.h1} lead={p.lead} photo={p.photo} photoSrc={photo("about.hero")} photoTitle={t.common.photoToAdd} />
      {(showMissing || !hasMissing(p.story)) && (
        <Section id="story" title={p.storyTitle} tone="shell">
          <p className="max-w-2xl text-lg">
            <Marked text={p.story} />
          </p>
        </Section>
      )}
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
          {legal.map(([label, value]) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd><Fill value={value} label={label} /></dd>
            </div>
          ))}
        </dl>
      </Section>
      <div className="bg-shell pb-4">
        <FinalCta lang={lang} t={t} code="ABOUT" />
      </div>
    </Shell>
  );
}
