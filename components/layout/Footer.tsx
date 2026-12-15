import Link from "next/link";
import { business } from "@/data/business";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { phoneHref, whatsappUrl } from "@/lib/whatsapp";
import { Fill } from "@/components/ui/ToAdd";
import { complete } from "@/lib/missing";
import { Logo, navItems } from "./Header";
import { CookieSettingsButton } from "@/components/tracking/CookieSettingsButton";

export function Footer({ lang, t, code, waText }: { lang: Locale; t: Dict; code: string; waText?: string }) {
  const tel = phoneHref();
  const social = [
    { label: "Instagram", url: business.instagram },
    { label: "Facebook", url: business.facebook },
    { label: "TikTok", url: business.tiktok },
  ].filter((s): s is { label: string; url: string } => !!s.url);
  const legalLines = complete(
    [
      [t.footer.licence, business.licenceNumber],
      ["ICE", business.ice],
      ["RC", business.rc],
    ] as [string, string | null][],
    ([, v]) => v,
  );
  return (
    <footer className="on-dark mt-24 bg-atlantic-dark text-white [&_a]:text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <div className="inline-block rounded-xl bg-sand px-3 py-2 [&_a]:!text-ink"><Logo lang={lang} /></div>
          <p className="mt-4 max-w-xs text-white/90">{t.footer.tagline}</p>
          {social.length > 0 && (
            <>
              <h2 className="mt-6 font-sans text-base font-bold uppercase tracking-wider text-white">{t.footer.follow}</h2>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div>
          <h2 className="font-sans text-base font-bold uppercase tracking-wider text-white">{t.footer.contact}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={whatsappUrl(waText ?? t.common.waHello, code)} target="_blank" rel="noopener" data-track="whatsapp">
                WhatsApp: <Fill value={business.phoneDisplay ?? business.whatsapp} label="WhatsApp number" />
              </a>
            </li>
            <li>
              {tel ? (
                <a href={tel} data-track="phone">{t.common.call}: {business.phoneDisplay}</a>
              ) : (
                <>{t.common.call}: <Fill value={null} label="phone" /></>
              )}
            </li>
            <li>
              {business.email ? <a href={`mailto:${business.email}`}>{business.email}</a> : <Fill value={null} label="email" />}
            </li>
            {business.breakdownPhone && (
              <li>
                <a href={`tel:+${business.breakdownPhone.replace(/\D/g, "")}`} data-track="phone">
                  {t.footer.breakdown}: {business.breakdownPhone}
                </a>
              </li>
            )}
            <li>
              <Fill value={business.address} label="address" />
              {business.mapsUrl && (
                <>
                  {" · "}
                  <a href={business.mapsUrl} target="_blank" rel="noopener">{t.footer.map}</a>
                </>
              )}
            </li>
            <li>{t.footer.hours}: <Fill value={business.hours[lang]} label="opening hours" /></li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h2 className="font-sans text-base font-bold uppercase tracking-wider text-white">{t.footer.pages}</h2>
            <ul className="mt-3 space-y-2">
              {navItems(lang, t).map((i) => (
                <li key={i.href}><Link href={i.href}>{i.label}</Link></li>
              ))}
              <li><Link href={href(lang, "/about")}>{t.nav.about}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-base font-bold uppercase tracking-wider text-white">{t.footer.legal}</h2>
            <ul className="mt-3 space-y-2">
              <li><Link href={href(lang, "/terms")}>{t.footer.terms}</Link></li>
              <li><Link href={href(lang, "/privacy")}>{t.footer.privacy}</Link></li>
              <li><Link href={href(lang, "/cookies")}>{t.footer.cookies}</Link></li>
              <li><CookieSettingsButton label={t.footer.cookieSettings} /></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl space-y-1 px-4 py-6 text-[0.95rem] text-white/85 md:px-6">
          {legalLines.length > 0 && (
            <p>
              {legalLines.map(([label, v], i) => (
                <span key={label}>
                  {i > 0 && " · "}
                  {label}: <Fill value={v} label={label} />
                </span>
              ))}
            </p>
          )}
          {business.legalOperator && <p>{t.footer.operator}: {business.legalOperator}</p>}
          <p>© {new Date().getFullYear()} <Fill value={business.name} label="business name" />. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
