"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/cn";
import { image } from "@/lib/images";

export function HeroMiniStepper({ className }: { className?: string }) {
  const { dict } = useI18n();
  const steps = dict.trust.miniSteps;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (paused || reduce) return;

    timerRef.current = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 5600);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, reduce, steps.length]);

  const rack = image("rack-studio.webp");

  return (
    <article
      className={cn(
        "flex min-h-[184px] flex-col justify-between rounded-2xl border border-line bg-surface p-6",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label={dict.trust.miniLabel}
    >
      <div className="flex items-center justify-between">
        <span className="type-mono text-ink-muted">{dict.trust.miniLabel}</span>
        <span className="type-mono tabular-nums text-ink-muted">
          0{active + 1} / 0{steps.length}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {steps.map((step, index) => {
          const isActive = index === active;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              className="group relative pb-2.5 text-left"
            >
              <span className="mb-1 block type-mono text-[10px] text-ink-muted">
                0{index + 1}
              </span>
              <span
                className={cn(
                  "block font-display text-[12px] font-semibold tracking-[-0.01em] transition-colors sm:text-[13px]",
                  isActive ? "text-brand-ink" : "text-ink-soft group-hover:text-ink",
                )}
              >
                {step.title}
              </span>
              {isActive ? (
                <motion.span
                  layoutId="miniStepUnderline"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : (
                <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="min-h-[56px] max-w-[260px] flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="type-body text-[13px] leading-relaxed text-ink"
            >
              {steps[active]?.desc}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="relative hidden h-[64px] w-[84px] shrink-0 overflow-hidden rounded-lg border border-line sm:block">
          <Image
            src={rack.src}
            alt={dict.trust.miniImageAlt}
            width={rack.width}
            height={rack.height}
            sizes="84px"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}
