import type { ReactNode } from "react";

import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

type SectionHeadProps = {
  index: string;
  label: string;
  heading: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
  align?: "start" | "center";
};

export function SectionHead({
  index,
  label,
  heading,
  description,
  action,
  className,
  align = "start",
}: SectionHeadProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        align === "center" && "items-center text-center lg:flex-col lg:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <SectionLabel index={index} className={align === "center" ? "justify-center" : undefined}>
          {label}
        </SectionLabel>
        <h2 className="type-h2 mt-4">{heading}</h2>
        {description ? (
          <p className="type-body mt-3 max-w-xl text-ink-soft">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
