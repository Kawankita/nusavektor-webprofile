import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  href?: string | null;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: "size-6", name: "text-[13px]", tag: "text-[7px]" },
  md: { mark: "size-7", name: "text-[15px]", tag: "text-[7.5px]" },
  lg: { mark: "size-9", name: "text-[19px]", tag: "text-[8px]" },
};

export function Logo({
  className,
  href = null,
  showTagline = true,
  size = "md",
}: LogoProps) {
  const scale = sizes[size];

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={cn("shrink-0 text-ink", scale.mark)}
      >
        <path
          d="M5 27V5l22 22V5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="16" cy="16" r="2.6" className="fill-brand" />
      </svg>
      <span className="flex flex-col gap-[3px] leading-none">
        <span
          className={cn(
            "font-display font-semibold uppercase tracking-[-0.01em] text-ink",
            scale.name,
          )}
        >
          Nusavektor
        </span>
        {showTagline ? (
          <span
            className={cn(
              "font-mono uppercase tracking-[0.18em] text-ink-muted",
              scale.tag,
            )}
          >
            Strategi &amp; Operasional
          </span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {content}
    </Link>
  );
}
