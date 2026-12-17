"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type FloatingProps = {
  children: ReactNode;
  className?: string;
  depth?: number;
  amplitude?: number;
  duration?: number;
};

export function Floating({
  children,
  className,
  depth = 12,
  amplitude = 6,
  duration = 3.8,
}: FloatingProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reduce) return;

    const floatTween = gsap.to(inner, {
      y: amplitude,
      duration,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    const scrollTween = gsap.to(outer, {
      yPercent: depth,
      ease: "none",
      scrollTrigger: {
        trigger: outer.closest("[data-float-scope]") ?? outer,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    return () => {
      floatTween.kill();
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
    };
  }, [amplitude, depth, duration, reduce]);

  return (
    <div ref={outerRef} className={cn(className)}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
