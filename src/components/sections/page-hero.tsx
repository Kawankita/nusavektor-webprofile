import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type PageTitlePart = { text: string; accent?: boolean };

type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: PageTitlePart[];
  description: string;
  note?: string;
  aside?: ReactNode;
  className?: string;
};

export function PageHero({
  index,
  eyebrow,
  title,
  description,
  note,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden pb-10 pt-8 lg:pb-16 lg:pt-12", className)}>
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60"
      />
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              <span className="type-mono text-brand-ink">{index}</span>
              <span className="type-mono text-ink-muted">{eyebrow}</span>
            </div>
            <h1 className="type-display mt-4 max-w-[24ch] text-ink">
              {title.map((part, partIndex) =>
                part.accent ? (
                  <span key={partIndex} className="text-brand-ink">
                    {part.text}
                  </span>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )}
            </h1>
            <p className="type-body mt-5 max-w-2xl text-ink-soft">{description}</p>
            {note ? (
              <p className="mt-4 inline-flex items-center gap-2 type-mono text-ink-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                {note}
              </p>
            ) : null}
          </div>
          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function Breadcrumb({
  locale,
  items,
}: {
  locale: string;
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="container-page">
      <ol className="flex flex-wrap items-center gap-2 type-mono text-ink-muted">
        <li>
          <Link href={`/${locale}`} className="transition-colors hover:text-ink">
            {items[0]?.label}
          </Link>
        </li>
        {items.slice(1).map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ArrowUpRight
              className="size-3 text-ink-muted/60"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
