"use client";

import { useEffect } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";

export function SmoothScrollProvider() {
  useEffect(() => {
    let lenis: import("lenis").default | null = null;
    let tick: ((time: number) => void) | null = null;
    let cancelled = false;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        autoRaf: false,
        anchors: { offset: -88 },
        respectReducedMotion: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    };

    void start();

    return () => {
      cancelled = true;
      if (!lenis) return;
      if (tick) gsap.ticker.remove(tick);
      lenis.destroy();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return null;
}
