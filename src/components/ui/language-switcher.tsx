"use client";

import { motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import {
  localeLabels,
  locales,
  switchLocalePath,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/cn";

type LanguageSwitcherProps = {
  className?: string;
  pillId?: string;
  size?: "sm" | "md";
};

export function LanguageSwitcher({
  className,
  pillId = "activeLangPill",
  size = "md",
}: LanguageSwitcherProps) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  const change = (next: Locale) => {
    if (next === locale) return;
    const search = window.location.search;
    const hash = window.location.hash;
    const nextPath = `${switchLocalePath(pathname, next)}${search}${hash}`;
    startTransition(() => {
      router.push(nextPath);
    });
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5",
        className,
      )}
      role="group"
      aria-label={dict.common.switchLanguage}
    >
      {locales.map((item) => {
        const active = item === locale;
        return (
          <button
            key={item}
            type="button"
            onClick={() => change(item)}
            aria-pressed={active}
            lang={item}
            className={cn(
              "relative inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-[0.08em] transition-colors duration-300",
              size === "sm" ? "h-6 px-2 text-[9px]" : "h-7 px-2.5 text-[10px]",
              active ? "text-white" : "text-ink-soft hover:text-ink",
            )}
          >
            {active ? (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{localeLabels[item]}</span>
          </button>
        );
      })}
    </div>
  );
}
