import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Link from "next/link";

import { CountUp } from "@/components/motion/count-up";
import { HeroMiniStepper } from "@/components/sections/hero-mini-stepper";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

type TrustStripProps = {
  locale: Locale;
  dict: Dictionary;
  className?: string;
};

export function TrustStrip({ locale, dict, className }: TrustStripProps) {
  return (
    <div
      className={cn(
        "grid gap-3 md:grid-cols-12",
        className,
      )}
    >
      <article className="relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-2xl bg-anchor p-6 text-on-anchor md:col-span-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 size-40 rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(225,37,27,0.32) 0%, rgba(225,37,27,0.05) 48%, transparent 70%)",
          }}
        />
        <div className="relative">
          <CountUp
            value={dict.trust.yearsValue}
            suffix={dict.trust.yearsSuffix}
            className="block text-[44px] leading-none text-white lg:text-[52px]"
          />
          <p className="mt-2 text-sm text-on-anchor">{dict.trust.yearsLabel}</p>
        </div>
        <div className="relative flex items-start gap-2.5 border-t border-white/10 pt-4">
          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
          <p className="text-xs leading-relaxed text-on-anchor-soft">
            {dict.trust.yearsSub}
          </p>
        </div>
      </article>

      <article className="flex min-h-[184px] flex-col justify-between rounded-2xl border border-line bg-surface p-6 md:col-span-4">
        <div className="flex items-start justify-between gap-4">
          <p className="type-title max-w-[16rem] text-ink">
            {dict.trust.standardsTitle}
          </p>
          <BadgeCheck
            className="size-6 shrink-0 text-brand-ink"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div>
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-ink-soft">
            {dict.trust.standards.map((standard, index) => (
              <span key={standard} className="inline-flex items-center gap-1.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-brand-ink">
                    ·
                  </span>
                ) : null}
                <span>{standard}</span>
              </span>
            ))}
          </p>
          <Link
            href={`/${locale}/tentang-kami#sertifikasi`}
            className="group mt-5 inline-flex items-center gap-1.5 type-label text-ink transition-colors hover:text-brand-ink"
          >
            {dict.trust.standardsLink}
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>

      <HeroMiniStepper className="md:col-span-5" />
    </div>
  );
}
