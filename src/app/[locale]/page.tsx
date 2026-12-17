import { notFound } from "next/navigation";

import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { KpiStrip } from "@/components/sections/kpi-strip";
import { PartnersMarquee } from "@/components/sections/partners-marquee";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: `${dict.meta.defaultTitle} — ${site.name}`,
    description: dict.meta.defaultDescription,
    path: "",
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} />
      <PartnersMarquee />
      <ServicesSection locale={locale} />
      <ProcessSection />
      <KpiStrip dict={dict} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
