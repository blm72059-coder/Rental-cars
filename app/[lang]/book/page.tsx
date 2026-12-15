import type { Metadata } from "next";
import { getDict, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { Shell } from "@/components/layout/Shell";
import { BookingForm } from "@/components/booking/BookingForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const b = getDict(lang).pages.book;
  return pageMeta(lang, "/book", b.metaTitle, b.metaDescription);
}

export default async function BookPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  const b = t.pages.book;
  return (
    <Shell lang={lang} t={t} path="/book" code="BOOK" hideMobileBar>
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 md:px-6 md:pt-12">
        <h1 className="text-4xl font-semibold md:text-5xl">{b.h1}</h1>
        <p className="mt-3 text-lg text-ink-soft">{b.lead}</p>
        <div className="mt-8">
          <BookingForm
            lang={lang}
            t={{ categories: t.categories, pages: { book: b } }}
            common={{
              manual: t.common.manual,
              automatic: t.common.automatic,
              seats: t.common.seats,
              photoToAdd: t.common.photoToAdd,
              refundableDeposit: t.common.refundableDeposit,
              pricePerDay: t.common.pricePerDay,
            }}
            privacyHref={href(lang, "/privacy")}
            homeHref={href(lang, "/")}
          />
        </div>
      </div>
    </Shell>
  );
}
