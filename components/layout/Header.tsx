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

export function Logo({ lang }: { lang: Locale }) {
  return (
    <Link href={href(lang, "/")} className="flex items-center gap-2 text-ink no-underline hover:text-ink">
      <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9 shrink-0">
        <circle cx="20" cy="20" r="20" fill="#0e5e6f" />
        <circle cx="27" cy="13" r="5" fill="#f3b25a" />
        <path d="M0 24c5 0 5-3 10-3s5 3 10 3 5-3 10-3 5 3 10 3v16H0Z" fill="#f6efe4" opacity=".9" />
        <path d="M0 30c5 0 5-3 10-3s5 3 10 3 5-3 10-3 5 3 10 3v10H0Z" fill="#b44a24" opacity=".85" />
      </svg>
      <span className="font-display text-lg font-semibold leading-tight">{siteName()}</span>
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
