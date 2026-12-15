import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { LandingPage, landingConfig } from "@/components/pages/LandingPage";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const L = getDict(lang).landing.automaticSuv;
  return pageMeta(lang, landingConfig.automaticSuv.path, L.metaTitle, L.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Locale;
  return <LandingPage id="automaticSuv" lang={lang} />;
}
