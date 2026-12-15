import type { ReactNode } from "react";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBar } from "./MobileBar";
import { Consent } from "@/components/tracking/Consent";

type Props = {
  lang: Locale;
  t: Dict;
  /** Path without language prefix, e.g. "/taghazout". Used for the language switch. */
  path: string;
  /** Short page code added to WhatsApp messages, e.g. "TGZ". */
  code: string;
  bookHref?: string;
  children: ReactNode;
};

export function Shell({ lang, t, path, code, bookHref, children }: Props) {
  return (
    <div data-page={code}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-shell focus:px-4 focus:py-3 focus:font-bold"
      >
        {t.common.skip}
      </a>
      <Header lang={lang} t={t} path={path} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer lang={lang} t={t} code={code} />
      <MobileBar lang={lang} t={t} code={code} bookHref={bookHref} />
      <Consent labels={t.consent} cookiesHref={href(lang, "/cookies")} />
    </div>
  );
}
