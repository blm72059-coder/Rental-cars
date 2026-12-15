import Image from "next/image";
import Link from "next/link";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { siteName } from "@/lib/format";
import { MobileMenu } from "./MobileMenu";
import { bookUrl } from "@/lib/links";

export function navItems(lang: Locale, t: Dict) {
  return [
    { href: href(lang, "/cars"), label: t.nav.cars },
    { href: href(lang, "/agadir-airport"), label: t.nav.airport },
    { href: href(lang, "/taghazout"), label: t.nav.taghazout },
    { href: href(lang, "/automatic"), label: t.nav.automatic },
    { href: href(lang, "/no-deposit"), label: t.nav.noDeposit },
    { href: href(lang, "/faq"), label: t.nav.faq },
    { href: href(lang, "/contact"), label: t.nav.contact },
  ];
}

/** HAYFA CARS logo. Made from your logo file by scripts/make-logo.py. */
export function Logo({ lang, full = false }: { lang: Locale; full?: boolean }) {
  const name = siteName();
  return (
    <Link href={href(lang, "/")} className="flex items-center no-underline" aria-label={name}>
      {full ? (
        <Image src="/brand/logo-full.png" alt={name} width={152} height={100} className="h-[100px] w-auto" />
      ) : (
        <Image src="/brand/logo-header.png" alt={name} width={108} height={48} loading="eager" className="h-12 w-auto md:h-14" />
      )}
    </Link>
  );
}

export function Header({ lang, t, path, code }: { lang: Locale; t: Dict; path: string; code: string }) {
  const other: Locale = lang === "en" ? "fr" : "en";
  const items = navItems(lang, t);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-sand/95 backdrop-blur supports-[backdrop-filter]:bg-sand/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:h-18 md:px-6">
        <Logo lang={lang} />
        <nav aria-label={t.common.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  aria-current={i.href === href(lang, path) ? "page" : undefined}
                  className="rounded-full px-3 py-2 font-bold text-ink no-underline hover:bg-shell hover:text-atlantic aria-[current=page]:text-atlantic aria-[current=page]:underline"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={href(other, path)}
            hrefLang={other}
            lang={other}
            aria-label={t.common.switchToLabel}
            className="rounded-full px-3 py-2 font-bold text-atlantic no-underline hover:bg-shell"
          >
            {other.toUpperCase()}
          </Link>
          <Link href={bookUrl(lang, code)} className="btn-book hidden !min-h-11 !px-5 md:inline-flex">
            {t.common.book}
          </Link>
          <MobileMenu items={items} labels={{ menu: t.common.menu, close: t.common.close, nav: t.common.mainNav }} />
        </div>
      </div>
    </header>
  );
}
