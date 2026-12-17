"use client";

import { Clock } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import {
  formatJakartaClock,
  getAvailability,
  getJakartaTime,
  type Availability,
} from "@/lib/hours";
import { cn } from "@/lib/cn";

type HoursWidgetProps = {
  className?: string;
  compact?: boolean;
};

export function HoursWidget({ className, compact = false }: HoursWidgetProps) {
  const { dict } = useI18n();
  const copy = dict.services.hours;
  const reduce = useReducedMotion();
  const [now, setNow] = useState<{
    label: string;
    weekday: number;
    availability: Availability;
  } | null>(null);

  useEffect(() => {
    const tick = () => {
      const time = getJakartaTime();
      setNow({
        label: formatJakartaClock(time),
        weekday: time.weekday,
        availability: getAvailability(time),
      });
    };

    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const statusLabel =
    now?.availability === "open"
      ? copy.openNow
      : now?.availability === "appointment"
        ? copy.byAppointment
        : copy.closedNow;

  const dotClass =
    now?.availability === "open"
      ? "bg-emerald-500"
      : now?.availability === "appointment"
        ? "bg-amber-500"
        : "bg-ink-muted";

  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl border border-line bg-surface p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="type-title text-ink">{copy.title}</h3>
          <p className="mt-1 type-mono text-ink-muted">{copy.timezone}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1">
          <span
            aria-hidden="true"
            className={cn("relative flex size-1.5 rounded-full", dotClass)}
          >
            {now?.availability === "open" && !reduce ? (
              <span className={cn("absolute inset-0 animate-ping rounded-full", dotClass)} />
            ) : null}
          </span>
          <span className="type-mono text-ink-soft">
            {now ? statusLabel : copy.live}
          </span>
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="type-mono text-ink-muted">{copy.live}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums tracking-[-0.03em] text-ink">
            {now ? now.label : "—:—"}
          </p>
        </div>
        <Clock className="size-5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
      </div>

      {compact ? (
        <p className="mt-4 type-body text-ink-soft">{copy.note}</p>
      ) : (
        <ul className="mt-3 flex flex-col">
          {copy.days.map((day, index) => {
            const isToday = now?.weekday === index;
            const isSunday = index === 0;
            return (
              <li
                key={day.label}
                className={cn(
                  "flex items-center justify-between gap-3 border-b border-line/60 py-2 text-sm last:border-b-0",
                  isToday ? "text-ink" : "text-ink-soft",
                )}
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1 rounded-full",
                      isToday ? "bg-brand" : "bg-transparent",
                    )}
                  />
                  {day.label}
                  {isToday ? (
                    <span className="type-mono text-[9px] text-brand-ink">{copy.today}</span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "type-mono tabular-nums",
                    isSunday ? "text-ink-muted" : "text-ink-soft",
                  )}
                >
                  {day.hours}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {!compact ? (
        <p className="mt-4 flex items-center gap-2 type-mono text-ink-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          {copy.note}
        </p>
      ) : null}
    </article>
  );
}
