"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { useI18n } from "@/components/providers/i18n-provider";
import { SectionHead } from "@/components/sections/section-head";
import { cn } from "@/lib/cn";
import { image } from "@/lib/images";

const DURATION = 6400;

export function ProcessSection() {
  const { dict } = useI18n();
  const copy = dict.process;
  const steps = copy.steps;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);
  const asset = image("process-line.webp");

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % steps.length);
    }, DURATION);
    return () => window.clearTimeout(timer);
  }, [active, paused, reduce, steps.length]);

  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section
      id="proses"
      className="relative scroll-mt-24 border-y border-line bg-surface py-16 lg:py-24"
    >
      <div className="container-page">
        <SectionHead
          index="03"
          label={copy.eyebrow}
          heading={copy.heading}
          description={copy.description}
          action={
            <span className="hidden items-center gap-2 type-mono text-ink-muted lg:inline-flex">
              <span className="size-1.5 rounded-full bg-brand" />
              {copy.cardTitle}
            </span>
          }
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <ParallaxImage
                  src={asset.src}
                  alt={copy.imageAlt}
                  blurDataURL={asset.blurDataURL}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  strength={6}
                  wrapperClassName="aspect-[4/3] rounded-2xl border border-line"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <span className="type-mono text-white/80">{copy.imageCaption}</span>
                  <span className="type-mono text-white/60">
                    {String(active + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas px-4 py-3">
                <span className="type-mono text-ink-muted">
                  {copy.counterPrefix} {active + 1} / {steps.length}
                </span>
                <div
                  aria-hidden="true"
                  className="relative h-1 flex-1 overflow-hidden rounded-full bg-line"
                >
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-brand"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="flex flex-col">
              {steps.map((step, index) => {
                const isActive = index === active;
                return (
                  <div
                    key={step.number}
                    className={cn(
                      "border-b border-line first:border-t",
                      isActive && "bg-canvas",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-expanded={isActive}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-1 py-5 text-left sm:px-4"
                    >
                      <span
                        className={cn(
                          "inline-flex size-9 items-center justify-center rounded-full border font-mono text-[11px] transition-colors",
                          isActive
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-surface text-ink-muted group-hover:border-line-strong group-hover:text-ink",
                        )}
                      >
                        {isActive ? (
                          <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          step.number
                        )}
                      </span>

                      <span>
                        <span
                          className={cn(
                            "block font-display text-[17px] font-semibold leading-snug tracking-[-0.02em] transition-colors sm:text-lg",
                            isActive ? "text-ink" : "text-ink-soft group-hover:text-ink",
                          )}
                        >
                          {step.title}
                        </span>
                        <span className="mt-0.5 block type-mono text-ink-muted">
                          {step.meta}
                        </span>
                      </span>

                      <ArrowRight
                        className={cn(
                          "size-4 transition-transform duration-300",
                          isActive
                            ? "text-brand-ink"
                            : "text-ink-muted group-hover:translate-x-0.5",
                        )}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="relative overflow-hidden">
                      <motion.div
                        ref={progressRef}
                        initial={false}
                        animate={{
                          height: isActive ? "auto" : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl px-1 pb-5 pl-14 text-sm leading-relaxed text-ink-soft sm:px-4 sm:pl-[3.75rem]">
                          {step.description}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="type-mono text-ink-muted">
                {String(active + 1).padStart(2, "0")} — {String(steps.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setActive((current) => (current + 1) % steps.length)}
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 type-label text-ink transition-colors hover:border-line-strong hover:bg-elevated"
              >
                {copy.nextLabel}
                <ArrowRight
                  className="size-3.5 text-brand-ink transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
