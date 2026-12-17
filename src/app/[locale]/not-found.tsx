"use client";

import { ArrowRight, Compass, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/ui/button";
import en from "@/i18n/messages/en.json";
import id from "@/i18n/messages/id.json";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] === "en" ? "en" : "id";
  const dict = locale === "en" ? en : id;
  const copy = dict.notFound;

  return (
    <section className="relative overflow-hidden pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
            <Compass className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
            <span className="type-mono text-ink-muted">{copy.eyebrow}</span>
          </span>

          <p className="mt-6 font-display text-[clamp(5rem,18vw,11rem)] font-bold leading-none tracking-[-0.07em] text-ink/10 dark:text-ink/15">
            404
          </p>

          <h1 className="type-display mt-2 text-ink">{copy.title}</h1>
          <p className="type-body mx-auto mt-4 max-w-md text-ink-soft">
            {copy.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink
              href={`/${locale}`}
              variant="primary"
              size="lg"
              icon="right"
            >
              {copy.cta}
            </ButtonLink>
            <Link
              href={`/${locale}/kontak`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:border-line-strong hover:bg-elevated"
            >
              <Home className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {copy.secondary}
              <ArrowRight className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
