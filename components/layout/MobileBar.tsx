import Link from "next/link";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

/** Always-visible bottom bar on phones. Body has bottom padding so it never hides content. */
export function MobileBar({ lang, t, code, bookHref }: { lang: Locale; t: Dict; code: string; bookHref?: string }) {
  return (
    <nav
      aria-label={t.mobileBar.label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-shell/95 px-3 pt-2.5 backdrop-blur md:hidden"
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <Link href={bookHref ?? href(lang, "/book")} className="btn-book w-full">
          {t.common.book}
        </Link>
        <a
          href={whatsappUrl(t.common.waHello, code)}
          target="_blank"
          rel="noopener"
          data-track="whatsapp"
          className="btn-quiet w-full"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          {t.common.whatsapp}
        </a>
      </div>
    </nav>
  );
}
