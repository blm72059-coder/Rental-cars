import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { LegalPage } from "@/components/pages/LegalPage";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const d = getDict(lang).pages.legal.cookies;
  return pageMeta(lang, "/cookies", d.metaTitle, d.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Locale;
  return <LegalPage id="cookies" lang={lang} />;
}
