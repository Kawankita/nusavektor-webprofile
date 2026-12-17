"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/cn";

const wordmarkStyles = [
  "font-display text-[17px] tracking-[-0.01em]",
  "font-display text-[16px] tracking-[0.08em]",
  "font-mono text-[12px] tracking-[0.16em]",
  "font-display text-[17px]",
  "font-display text-[16px] tracking-[0.02em]",
  "font-mono text-[12px] tracking-[0.14em]",
  "font-display text-[17px] tracking-[-0.01em]",
];

const glyphs = [
  "rounded-[3px]",
  "rounded-full",
  "rotate-45 rounded-[2px]",
  "rounded-full",
  "rounded-[3px]",
  "rounded-full",
  "rotate-45 rounded-[2px]",
];

export function PartnersMarquee() {
  const { dict } = useI18n();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();
    let visible = true;

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      last = performance.now();
    };

    const step = (time: number) => {
      const delta = Math.min(64, time - last);
      last = time;

      if (visible && !paused) {
        scroller.scrollLeft += delta * 0.028;
        const half = scroller.scrollWidth / 2;
        if (half > 0 && scroller.scrollLeft >= half) {
          scroller.scrollLeft -= half;
        }
      }

      frame = window.requestAnimationFrame(step);
    };

    frame = window.requestAnimationFrame(step);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [paused]);

  const move = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * Math.max(220, scroller.clientWidth * 0.35),
      behavior: "smooth",
    });
  };

  const logos = dict.partners.logos;

  return (
    <section id="mitra" aria-labelledby="partners-title" className="container-page py-10 lg:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-brand" />
            <span className="type-mono text-brand-ink">04</span>
            <span className="type-mono text-ink-muted">{dict.nav.partners}</span>
          </div>
          <h2 id="partners-title" className="type-title mt-3 text-ink">
            {dict.partners.title}
          </h2>
          <p className="mt-2 max-w-md text-sm text-ink-soft">
            {dict.partners.description}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={dict.partners.prev}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-elevated"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={dict.partners.next}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-elevated"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="marquee-mask mt-6 border-y border-line"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          ref={scrollerRef}
          className="no-scrollbar flex overflow-x-auto py-6"
          aria-label={dict.partners.title}
          tabIndex={0}
        >
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              aria-hidden={setIndex === 1}
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            >
              {logos.map((logo, index) => (
                <span
                  key={`${setIndex}-${logo}`}
                  className="group inline-flex shrink-0 cursor-default items-center gap-2.5 opacity-60 transition-opacity duration-300 hover:opacity-100 focus-within:opacity-100"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2.5 bg-ink-muted transition-colors duration-300 group-hover:bg-brand",
                      glyphs[index % glyphs.length],
                    )}
                  />
                  <span
                    className={cn(
                      "whitespace-nowrap text-ink uppercase",
                      wordmarkStyles[index % wordmarkStyles.length],
                    )}
                  >
                    {logo}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
