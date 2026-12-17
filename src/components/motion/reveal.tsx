"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { gsap } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
          clearProps: "transform",
        },
      );
    }, element);

    return () => context.revert();
  }, [delay, reduce, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  selector?: string;
  start?: string;
  y?: number;
  scale?: number;
};

export function StaggerGroup({
  children,
  className,
  selector = "[data-stagger]",
  start = "top 85%",
  y = 32,
  scale = 0.985,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;

    const items = element.querySelectorAll(selector);
    if (items.length === 0) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        { y, opacity: 0, scale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
          clearProps: "transform",
        },
      );
    }, element);

    return () => context.revert();
  }, [reduce, scale, selector, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
