"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type ParallaxImageProps = {
  src: string;
  alt: string;
  blurDataURL?: string;
  sizes: string;
  priority?: boolean;
  wrapperClassName?: string;
  imageClassName?: string;
  strength?: number;
};

export function ParallaxImage({
  src,
  alt,
  blurDataURL,
  sizes,
  priority = false,
  wrapperClassName,
  imageClassName,
  strength = 10,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const image = imageRef.current;
    if (!wrapper || !image || reduce) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -strength, scale: 1.08 },
        {
          yPercent: strength,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, wrapper);

    return () => context.revert();
  }, [reduce, strength]);

  return (
    <div
      ref={wrapperRef}
      className={cn("relative overflow-hidden bg-anchor", wrapperClassName)}
    >
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        className={cn("h-full w-full object-cover will-change-transform", imageClassName)}
      />
    </div>
  );
}
