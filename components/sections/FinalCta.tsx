import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { bookUrl } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";

export function FinalCta({ lang, t, code, title, text, waText, place }: { lang: Locale; t: Dict; code: string; title?: string; text?: string; waText?: string; place?: string }) {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-4 md:px-6">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
        <svg aria-hidden="true" viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full text-atlantic/60">
          <path fill="currentColor" d="M0 30c50 0 50-20 100-20s50 20 100 20 50-20 100-20 50 20 100 20v30H0Z" />
        </svg>
        <div className="on-dark relative">
          <h2 id="cta-title" className="text-3xl text-white md:text-4xl">
            {title ?? t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/90">{text ?? t.home.ctaText}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={bookUrl(lang, code, { place })} className="btn-book">
              {t.common.requestBooking}
            </Link>
            <a href={whatsappUrl(waText ?? t.common.waHello, code)} target="_blank" rel="noopener" data-track="whatsapp" className="btn-quiet">
              <Icon name="whatsapp" className="h-5 w-5" />
              {t.common.whatsappLong}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
