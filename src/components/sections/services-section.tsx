"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Check,
  Network,
  SearchCheck,
  ShieldCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { useI18n } from "@/components/providers/i18n-provider";
import { HoursWidget } from "@/components/sections/hours-widget";
import { SectionHead } from "@/components/sections/section-head";
import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

const icons = [SearchCheck, Network, ChartNoAxesCombined, ShieldCheck];

export function ServicesSection({ locale }: { locale: Locale }) {
  const { dict } = useI18n();
  const services = dict.services;
  const [active, setActive] = useState(0);
  const [modal, setModal] = useState<number | null>(null);
  const selected = services.items[active] ?? services.items[0];
  const SelectedIcon = icons[active % icons.length] ?? SearchCheck;

  useEffect(() => {
    if (modal === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  const modalItem = modal !== null ? services.additional[modal] : null;

  return (
    <section id="kapabilitas" className="container-page py-16 lg:py-24">
      <div id="layanan" className="scroll-mt-28" />
      <SectionHead
        index="02"
        label={services.eyebrow}
        heading={services.heading}
        description={services.description}
        action={
          <ButtonLink
            href={`/${locale}/layanan`}
            variant="secondary"
            size="md"
            icon="up-right"
          >
            {services.cta}
          </ButtonLink>
        }
      />

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {services.items.map((item, index) => {
            const Icon = icons[index % icons.length] ?? SearchCheck;
            const isActive = index === active;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                className={cn(
                  "group relative flex min-h-[172px] flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-[background-color,border-color,color] duration-300",
                  isActive
                    ? "border-transparent bg-anchor text-on-anchor"
                    : "border-line bg-surface text-ink hover:border-line-strong hover:bg-elevated",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-xl border transition-colors",
                      isActive
                        ? "border-white/15 bg-white/5 text-brand-ink"
                        : "border-line bg-canvas text-brand-ink",
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "type-mono tabular-nums",
                      isActive ? "text-white/60" : "text-ink-muted",
                    )}
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <h3
                    className={cn(
                      "font-display text-[17px] font-semibold tracking-[-0.02em]",
                      isActive ? "text-white" : "text-ink",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-[13px] leading-relaxed",
                      isActive ? "text-on-anchor-soft" : "text-ink-soft",
                    )}
                  >
                    {item.shortDesc}
                  </p>
                  <span
                    className={cn(
                      "mt-3 inline-flex items-center gap-1.5 type-mono",
                      isActive ? "text-brand-on-anchor" : "text-ink-muted",
                    )}
                  >
                    {services.viewCta}
                    <ArrowUpRight
                      className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={selected.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--brand-red-glow) 0%, transparent 68%)",
                }}
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 type-mono text-brand-ink">
                  <span className="size-1.5 rounded-full bg-brand" />
                  {services.detailBadge}
                </span>
                <span className="type-mono text-ink-muted">
                  {String(active + 1).padStart(2, "0")} / {String(services.items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="relative mt-5 flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand text-white">
                  <SelectedIcon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="type-h3 text-ink">{selected.title}</h3>
              </div>

              <p className="relative mt-4 text-sm leading-relaxed text-ink-soft">
                {selected.fullDesc}
              </p>

              <div className="relative mt-5 flex items-center justify-between rounded-xl border border-line bg-canvas px-3.5 py-2.5">
                <span className="type-mono text-ink-muted">{services.slaLabel}</span>
                <span className="type-mono text-ink">{selected.sla}</span>
              </div>

              <div className="relative mt-5">
                <p className="type-mono text-ink-muted">{services.deliverableLabel}</p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {selected.deliverables.map((deliverable) => (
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

              <div className="relative mt-auto pt-6">
                <ButtonLink
                  href={`/${locale}/kontak?layanan=${selected.slug}`}
                  variant="primary"
                  size="md"
                  icon="up-right"
                  className="w-full"
                >
                  {services.detailCta}
                </ButtonLink>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <HoursWidget className="lg:col-span-4" />

        <div className="flex flex-col rounded-2xl border border-line bg-surface p-6 lg:col-span-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="type-mono text-brand-ink">{services.additionalLabel}</span>
              <h3 className="type-h3 mt-2 text-ink">{services.additionalTitle}</h3>
              <p className="mt-1.5 max-w-md text-sm text-ink-soft">
                {services.additionalDesc}
              </p>
            </div>
            <span className="type-mono text-ink-muted">
              0{services.additional.length}
            </span>
          </div>

          <div className="mt-5 flex flex-1 flex-col divide-y divide-line border-y border-line">
            {services.additional.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setModal(index)}
                className="group grid flex-1 grid-cols-[auto_1fr_auto] items-center gap-4 py-4 text-left"
              >
                <span className="type-mono text-brand-ink">{item.meta}</span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-semibold leading-tight text-ink transition-colors group-hover:text-brand-ink">
                    {item.title}
                  </span>
                  <span className="mt-1 block truncate text-xs leading-relaxed text-ink-soft sm:whitespace-normal">
                    {item.desc}
                  </span>
                </span>
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-[border-color,color,transform] duration-300 group-hover:border-brand group-hover:text-brand-ink">
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {modalItem
        ? createPortal(
            <AnimatePresence>
              <div className="fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-center">
                <motion.button
                  type="button"
                  aria-label={dict.common.close}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setModal(null)}
                  className="absolute inset-0 cursor-default bg-black/50 backdrop-blur-[2px]"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="addon-modal-title"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-lg rounded-2xl border border-line bg-surface p-6 shadow-card"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="type-mono text-brand-ink">
                        {services.additionalLabel} · {modalItem.meta}
                      </span>
                      <h3
                        id="addon-modal-title"
                        className="type-h3 mt-2 text-ink"
                      >
                        {modalItem.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModal(null)}
                      aria-label={dict.common.close}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-elevated"
                    >
                      <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {modalItem.desc}
                  </p>

                  <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                    <ButtonLink
                      href={`/${locale}/kontak?layanan=lainnya`}
                      variant="primary"
                      size="md"
                      icon="up-right"
                      className="flex-1"
                      onClick={() => setModal(null)}
                    >
                      {services.additionalCta}
                    </ButtonLink>
                    <Link
                      href={`/${locale}/layanan`}
                      onClick={() => setModal(null)}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-line px-5 type-label text-ink transition-colors hover:border-line-strong hover:bg-elevated"
                    >
                      {dict.common.allServices}
                    </Link>
                  </div>
                </motion.div>
              </div>
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
