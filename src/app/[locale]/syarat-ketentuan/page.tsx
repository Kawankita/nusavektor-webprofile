import { notFound } from "next/navigation";

import { LegalPage } from "@/components/sections/legal-page";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: dict.legal.terms.title,
    description: dict.legal.terms.intro,
    path: "/syarat-ketentuan",
  });
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <LegalPage
      locale={locale}
      dict={dict}
      content={dict.legal.terms}
      kind="terms"
    />
  );
}
