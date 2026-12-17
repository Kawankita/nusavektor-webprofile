"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Floating } from "@/components/motion/floating";
import { Magnetic } from "@/components/motion/magnetic";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { useI18n } from "@/components/providers/i18n-provider";
import { TrustStrip } from "@/components/sections/trust-strip";
import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { image } from "@/lib/images";
import { site, whatsappUrl } from "@/lib/site";

type TitlePart = { text: string; accent?: boolean };

const channels = [
  { key: "whatsapp", icon: MessageCircle },
  { key: "email", icon: Mail },
  { key: "call", icon: Phone },
] as const;

export function Hero({ locale }: { locale: Locale }) {
  const { dict } = useI18n();
  const hero = dict.hero;
  const base = `/${locale}`;
  const asset = image("hero-operations.webp");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const title = hero.title as TitlePart[];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  const channelHref = (key: (typeof channels)[number]["key"]) => {
    if (key === "whatsapp") return whatsappUrl(dict.whatsapp.message);
    if (key === "email") return `mailto:${site.email}`;
    return site.phoneHref;
  };

  return (
    <section className="relative overflow-hidden pb-10 pt-6 lg:pb-14 lg:pt-10">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-70"
      />

      <div data-float-scope className="container-page relative">
        <div className="grid items-start gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:pr-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 backdrop-blur">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
                  <span className="relative size-1.5 rounded-full bg-brand" />
                </span>
                <span className="type-mono text-ink-soft">{hero.locationTag}</span>
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
              <span className="type-mono text-ink-muted">{hero.eyebrow}</span>
            </div>

            <h1 className="type-display mt-5 max-w-[22ch] text-ink">
              {title.map((part, index) =>
                part.accent ? (
                  <span key={index} className="text-brand-ink">
                    {part.text}
                  </span>
                ) : (
                  <span key={index}>{part.text}</span>
                ),
              )}
            </h1>

            <p className="type-body mt-5 max-w-xl text-ink-soft">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink
                  href={`${base}/kontak`}
                  variant="primary"
                  size="lg"
                  icon="up-right"
                >
                  {hero.primaryCta}
                </ButtonLink>
              </Magnetic>
              <ButtonLink
                href={`${base}/layanan`}
                variant="secondary"
                size="lg"
                icon="right"
              >
                {hero.secondaryCta}
              </ButtonLink>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted">
                <Clock3 className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {hero.note}
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
              <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted">
                <MapPin className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {dict.common.location}
              </span>
            </div>

            <div className="mt-10 hidden items-center justify-between gap-6 border-t border-line pt-4 lg:flex">
              <a
                href="#kapabilitas"
                className="group inline-flex items-center gap-2 type-mono text-ink-muted transition-colors hover:text-ink"
              >
                <ArrowDown
                  className="size-3.5 text-brand-ink transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {hero.scrollHint}
              </a>
              <span className="type-mono text-ink-muted">
                {dict.about.hero.facts[0]?.value} — {dict.meta.siteName}
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative">
              <ParallaxImage
                src={asset.src}
                alt={hero.imageAlt}
                blurDataURL={asset.blurDataURL}
                sizes="(min-width: 1024px) 38vw, 100vw"
                priority
                strength={5}
                wrapperClassName="aspect-[4/3] rounded-2xl border border-line sm:aspect-[16/11] lg:aspect-[4/5]"
                imageClassName="object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/45 via-transparent to-transparent"
              />

              <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-brand" />
                <span className="type-mono text-white/85">{hero.eyebrow}</span>
              </div>

              <p className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 type-mono text-white/80">
                <span>{hero.imageCaption}</span>
                <span className="tabular-nums">06°13&apos;S</span>
              </p>

              <Floating
                depth={18}
                className="absolute -bottom-6 -left-3 w-[min(78%,260px)] sm:-left-6"
              >
                <div
                  ref={menuRef}
                  className="relative rounded-2xl border border-line bg-surface/95 p-3.5 shadow-card backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="type-mono text-brand-ink">{hero.badgeSub}</p>
                      <p className="mt-1 font-display text-sm font-semibold leading-tight text-ink">
                        {hero.badgeTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuOpen((open) => !open)}
                      aria-expanded={menuOpen}
                      aria-label={hero.contactFab}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover"
                    >
                      {menuOpen ? (
                        <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Plus className="size-3.5" strokeWidth={2} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {menuOpen ? (
                      <motion.div
                        key="menu"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 border-t border-line pt-3 type-mono text-ink-muted">
                          {hero.contactMenuTitle}
                        </p>
                        <div className="mt-2 flex flex-col gap-1">
                          {channels.map((channel) => {
                            const option = hero.contactOptions.find(
                              (item) => item.key === channel.key,
                            );
                            if (!option) return null;
                            const Icon = channel.icon;
                            return (
                              <a
                                key={channel.key}
                                href={channelHref(channel.key)}
                                target={channel.key === "call" ? undefined : "_blank"}
                                rel={
                                  channel.key === "call"
                                    ? undefined
                                    : "noopener noreferrer"
                                }
                                className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-elevated"
                              >
                                <Icon
                                  className="size-3.5 shrink-0 text-brand-ink"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                                <span className="min-w-0">
                                  <span className="block truncate text-xs font-medium text-ink">
                                    {option.label}
                                  </span>
                                  <span className="block truncate type-mono text-[9px] text-ink-muted">
                                    {option.desc}
                                  </span>
                                </span>
                                <ArrowUpRight
                                  className="ml-auto size-3 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            );
                          })}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Floating>
            </div>

            <p className="mt-10 max-w-[26ch] text-xs leading-relaxed text-ink-muted lg:ml-auto lg:text-right">
              {hero.contactMenuDesc}
            </p>
          </div>
        </div>

        <TrustStrip locale={locale} dict={dict} className="mt-12 lg:mt-16" />
      </div>
    </section>
  );
}
