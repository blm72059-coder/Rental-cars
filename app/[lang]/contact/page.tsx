import type { Metadata } from "next";
import { business } from "@/data/business";
import { getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { phoneHref, whatsappUrl } from "@/lib/whatsapp";
import { businessJsonLd } from "@/lib/schema";
import { Shell } from "@/components/layout/Shell";
import { PageHero } from "@/components/sections/PageHero";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Fill } from "@/components/ui/ToAdd";
import { JsonLd } from "@/components/ui/JsonLd";

type Props = { params: Promise<{ lang: string }> };
const code = "CONTACT";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const p = getDict(lang).pages.contact;
  return pageMeta(lang, "/contact", p.metaTitle, p.metaDescription);
}

export default async function ContactPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const p = t.pages.contact;
  const tel = phoneHref();
  const rows: { icon: IconName; label: string; content: React.ReactNode }[] = [
    {
      icon: "whatsapp",
      label: p.whatsapp,
      content: (
        <a href={whatsappUrl(p.waText, code)} target="_blank" rel="noopener" data-track="whatsapp" className="btn-quiet mt-1">
          <Icon name="whatsapp" /> <Fill value={business.phoneDisplay ?? business.whatsapp} label="WhatsApp number" />
        </a>
      ),
    },
    {
      icon: "phone",
      label: p.phone,
      content: tel ? <a href={tel} data-track="phone">{business.phoneDisplay}</a> : <Fill value={null} label="phone" />,
    },
    {
      icon: "chat",
      label: p.email,
      content: business.email ? <a href={`mailto:${business.email}`}>{business.email}</a> : <Fill value={null} label="email" />,
    },
    {
      icon: "tag",
      label: p.address,
      content: (
        <>
          <Fill value={business.address} label="address" />
          {business.mapsUrl && (
            <>
              <br />
              <a href={business.mapsUrl} target="_blank" rel="noopener">{p.map}</a>
            </>
          )}
        </>
      ),
    },
    { icon: "check", label: p.hours, content: <Fill value={business.hours[lang]} label="opening hours" /> },
    ...(business.breakdownPhone
      ? [
          {
            icon: "alert" as IconName,
            label: t.footer.breakdown,
            content: (
              <a href={`tel:+${business.breakdownPhone.replace(/\D/g, "")}`} data-track="phone">
                {business.breakdownPhone}
              </a>
            ),
          },
        ]
      : []),
    ...(business.instagram || business.facebook
      ? [
          {
            icon: "chat" as IconName,
            label: t.footer.follow,
            content: (
              <span className="flex flex-wrap gap-x-5">
                {business.instagram && <a href={business.instagram} target="_blank" rel="noopener">Instagram</a>}
                {business.facebook && <a href={business.facebook} target="_blank" rel="noopener">Facebook</a>}
              </span>
            ),
          },
        ]
      : []),
  ];
  return (
    <Shell lang={lang} t={t} path="/contact" code={code} waText={p.waText}>
      <JsonLd data={businessJsonLd()} />
      <PageHero title={p.h1} lead={p.lead} photoTitle={t.common.photoToAdd} />
      <div className="mx-auto max-w-3xl px-4 pb-16 md:px-6">
        <dl className="card divide-y divide-ink/10 px-5">
          {rows.map((r) => (
            <div key={r.label} className="py-5">
              <dt className="flex items-center gap-3 font-bold">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foam text-atlantic">
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
                {r.label}
              </dt>
              <dd className="mt-1 pl-13">{r.content}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}
