import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Check,
  Network,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { HoursWidget } from "@/components/sections/hours-widget";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHead } from "@/components/sections/section-head";
import { ButtonLink } from "@/components/ui/button";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

const icons = [SearchCheck, Network, ChartNoAxesCombined, ShieldCheck];

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: dict.servicesPage.meta.title,
    description: dict.servicesPage.meta.description,
    path: "/layanan",
    image: "/images/process-line.webp",
    imageAlt: dict.process.imageAlt,
  });
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.servicesPage;
  const services = dict.services;

  return (
    <>
      <PageHero
        index="02"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title as Array<{ text: string; accent?: boolean }>}
        description={page.hero.description}
        note={page.hero.note}
        aside={<HoursWidget compact />}
      />

      <section className="container-page pb-16 lg:pb-24">
        <SectionHead
          index="02.1"
          label={page.scope.eyebrow}
          heading={page.scope.heading}
          description={page.scope.description}
        />

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          {services.items.map((item, index) => {
            const Icon = icons[index % icons.length] ?? SearchCheck;
            return (
              <article
                key={item.slug}
                id={item.slug}
                className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand-ink">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="type-mono text-ink-muted">
                      Service {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="type-mono tabular-nums text-ink-muted/70">
                    {item.slug}
                  </span>
                </div>

                <h2 className="type-h3 mt-5 text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.fullDesc}</p>

                <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
                  <p className="type-mono text-ink-muted">{page.scope.deliverablesLabel}</p>
                  <ul className="mt-2.5 flex flex-col gap-2">
                    {item.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                          <Check className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span className="text-[13px] leading-snug text-ink-soft">
                          {deliverable}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                  <div>
                    <p className="type-mono text-ink-muted">{page.scope.slaLabel}</p>
                    <p className="mt-0.5 type-mono text-brand-ink">{item.sla}</p>
                  </div>
                  <ButtonLink
                    href={`/${locale}/kontak?layanan=${item.slug}`}
                    variant="secondary"
                    size="md"
                    icon="up-right"
                  >
                    {page.scope.cta}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-surface py-14 lg:py-20">
        <div className="container-page">
          <SectionHead
            index="02.2"
            label={page.addons.eyebrow}
            heading={page.addons.heading}
            description={page.addons.description}
          />
          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {services.additional.map((item, index) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 transition-colors hover:border-line-strong hover:bg-elevated"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="type-mono text-brand-ink">{item.meta}</span>
                    <span className="type-mono text-ink-muted">0{index + 1}</span>
                  </div>
                  <h3 className="type-h3 mt-5 text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
                <a
                  href={`/${locale}/kontak?layanan=lainnya`}
                  className="group mt-6 inline-flex items-center gap-1.5 type-label text-ink transition-colors hover:text-brand-ink"
                >
                  {services.additionalCta}
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
