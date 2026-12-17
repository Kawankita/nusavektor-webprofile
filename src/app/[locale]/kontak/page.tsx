import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/contact/contact-form";
import { ContactMap } from "@/components/contact/contact-map";
import { HoursWidget } from "@/components/sections/hours-widget";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHead } from "@/components/sections/section-head";
import { ButtonLink } from "@/components/ui/button";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: dict.contact.meta.title,
    description: dict.contact.meta.description,
    path: "/kontak",
    image: "/images/operations-floor.webp",
    imageAlt: dict.about.hero.imageAlt,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const contact = dict.contact;
  const sidebar = contact.sidebar;

  const channels = [
    {
      label: sidebar.whatsapp,
      desc: sidebar.whatsappDesc,
      value: site.whatsappDisplay,
      href: whatsappUrl(dict.whatsapp.message),
      icon: MessageCircle,
      external: true,
    },
    {
      label: sidebar.email,
      desc: sidebar.emailDesc,
      value: site.email,
      href: `mailto:${site.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: sidebar.phone,
      desc: sidebar.phoneDesc,
      value: site.phoneDisplay,
      href: site.phoneHref,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <>
      <PageHero
        index="03"
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title as Array<{ text: string; accent?: boolean }>}
        description={contact.hero.description}
        note={contact.hero.note}
        aside={
          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                <Sparkles className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="type-mono text-ink-muted">{sidebar.eyebrow}</p>
                <p className="font-display text-sm font-semibold text-ink">{sidebar.title}</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
              {sidebar.responseDesc}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3">
              <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted">
                <Clock3 className="size-3 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {dict.header.hoursLabel} · {dict.header.hoursValue}
              </span>
              <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted">
                <MapPin className="size-3 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {dict.common.location}
              </span>
            </div>
          </div>
        }
      />

      <section className="container-page pb-16 lg:pb-20">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="type-mono text-brand-ink">{sidebar.eyebrow}</p>
              <h2 className="type-h3 mt-2 text-ink">{sidebar.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{sidebar.desc}</p>

              <ul className="mt-5 flex flex-col gap-2">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3 rounded-xl border border-line bg-canvas p-3.5 transition-colors hover:border-line-strong hover:bg-elevated"
                      >
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ink">
                            {channel.label}
                          </span>
                          <span className="block truncate type-mono text-ink-muted">
                            {channel.value}
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-ink-soft">
                            {channel.desc}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <HoursWidget compact />

            <div className="relative overflow-hidden rounded-2xl bg-anchor p-6 text-on-anchor">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--brand-red-glow) 0%, transparent 70%)",
                }}
              />
              <p className="relative type-mono text-brand-ink">{sidebar.responseTitle}</p>
              <p className="relative mt-2 text-sm leading-relaxed text-on-anchor-soft">
                {sidebar.responseDesc}
              </p>
              <div className="relative mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <span className="size-1.5 rounded-full bg-brand" />
                <span className="type-mono text-white/55">{contact.form.responseNote}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-14 lg:py-20">
        <div className="container-page">
          <SectionHead
            index="03.1"
            label={dict.nav.contact}
            heading={contact.offices.title}
            description={contact.offices.desc}
            action={
              <ButtonLink
                href={site.mapsUrl}
                external
                variant="secondary"
                size="md"
                icon="up-right"
              >
                {contact.map.cta}
              </ButtonLink>
            }
          />

          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {contact.offices.items.map((office, index) => (
              <article
                key={office.city}
                className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="type-mono text-brand-ink">
                      {String(index + 1).padStart(2, "0")} · {office.label}
                    </span>
                    <MapPin className="size-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="type-h3 mt-4 text-ink">{office.city}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                    {office.address}
                  </p>
                </div>
                <a
                  href={`tel:${office.phone.replace(/[^\d+]/g, "")}`}
                  className="mt-5 inline-flex items-center gap-2 type-mono text-ink transition-colors hover:text-brand-ink"
                >
                  <Phone className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                  {office.phone}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="py-14 lg:py-20">
        <ContactMap locale={locale} dict={dict} />
      </div>
    </>
  );
}
