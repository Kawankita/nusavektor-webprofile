import { ArrowRight, MessageCircle } from "lucide-react";

import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";

export function CtaBand({
  locale,
  dict,
  variant = "dark",
}: {
  locale: Locale;
  dict: Dictionary;
  variant?: "dark" | "plain";
}) {
  const copy = dict.cta;
  const dark = variant === "dark";

  return (
    <section className="container-page pb-16 lg:pb-24">
      <div
        className={
          dark
            ? "relative overflow-hidden rounded-3xl bg-anchor px-6 py-12 text-on-anchor sm:px-10 lg:px-14 lg:py-16"
            : "relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-10 lg:px-14 lg:py-16"
        }
      >
        {dark ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(70% 120% at 85% 10%, var(--brand-red-glow) 0%, transparent 62%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage:
                  "radial-gradient(90% 90% at 10% 10%, black 0%, transparent 70%)",
              }}
            />
          </>
        ) : null}

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              <span className="type-mono text-brand-ink">{copy.eyebrow}</span>
            </div>
            <h2
              className={
                dark
                  ? "type-h2 mt-4 max-w-[18ch] text-white"
                  : "type-h2 mt-4 max-w-[18ch] text-ink"
              }
            >
              {copy.title}
            </h2>
            <p
              className={
                dark
                  ? "mt-4 max-w-xl text-sm leading-relaxed text-on-anchor-soft"
                  : "mt-4 max-w-xl text-sm leading-relaxed text-ink-soft"
              }
            >
              {copy.description}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink
                  href={`/${locale}/kontak`}
                  variant="primary"
                  size="lg"
                  icon="up-right"
                >
                  {copy.primary}
                </ButtonLink>
              </Magnetic>
              <a
                href={whatsappUrl(dict.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  dark
                    ? "inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:border-white/60 hover:bg-white/10"
                    : "inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:border-line-strong hover:bg-elevated"
                }
              >
                <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {copy.secondary}
              </a>
            </div>
            <p className="type-mono text-ink-muted">
              {copy.note}
              <ArrowRight
                className="ml-1.5 inline size-3 text-brand-ink"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
