"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

function format(value: number, decimals: number) {
  return value.toFixed(decimals);
}

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reduce) {
      element.textContent = `${prefix}${format(value, decimals)}${suffix}`;
      return;
    }

    const counter = { value: 0 };

    const tween = gsap.to(counter, {
      value,
      duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 95%",
        once: true,
      },
      onStart: () => {
        element.textContent = `${prefix}${format(0, decimals)}${suffix}`;
      },
      onUpdate: () => {
        element.textContent = `${prefix}${format(counter.value, decimals)}${suffix}`;
      },
      onComplete: () => {
        element.textContent = `${prefix}${format(value, decimals)}${suffix}`;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [decimals, duration, prefix, reduce, suffix, value]);

  return (
    <span
      ref={ref}
      className={cn("type-metric tabular-nums", className)}
      aria-label={`${prefix}${format(value, decimals)}${suffix}`}
    >
      {prefix}
      {format(value, decimals)}
      {suffix}
    </span>
  );
}
