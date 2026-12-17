import { CountUp } from "@/components/motion/count-up";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/cn";

export function KpiStrip({
  dict,
  className,
}: {
  dict: Dictionary;
  className?: string;
}) {
  return (
    <section aria-label={dict.kpi.eyebrow} className={cn("container-page py-14 lg:py-20", className)}>
      <div className="relative overflow-hidden rounded-3xl bg-anchor px-6 py-10 text-on-anchor sm:px-8 lg:px-10 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 120% at 100% 0%, var(--brand-red-glow) 0%, transparent 60%)",
          }}
        />
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-brand" />
            <span className="type-mono text-brand-ink">{dict.kpi.eyebrow}</span>
          </div>
          <p className="type-mono text-white/45">{dict.kpi.caption}</p>
        </div>

        <dl className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {dict.kpi.items.map((item) => (
            <div key={item.label} className="border-t border-white/10 pt-4">
              <dd className="text-white">
                <CountUp
                  value={item.value}
                  decimals={item.decimals}
                  suffix={item.suffix}
                  className="text-[clamp(2rem,4.4vw,3rem)] leading-none"
                />
              </dd>
              <dt className="mt-3 type-mono text-white/50">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
