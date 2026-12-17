import { cn } from "@/lib/cn";

type SectionLabelProps = {
  index: string;
  children: React.ReactNode;
  tone?: "brand" | "muted" | "light";
  className?: string;
};

const tones = {
  brand: "text-brand-ink",
  muted: "text-ink-muted",
  light: "text-white/55",
};

export function SectionLabel({
  index,
  children,
  tone = "brand",
  className,
}: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          tone === "light" ? "bg-white/40" : "bg-brand",
        )}
      />
      <span className={cn("type-mono", tones[tone])}>{index}</span>
      <span
        className={cn(
          "type-mono",
          tone === "light" ? "text-white/55" : "text-ink-muted",
        )}
      >
        {children}
      </span>
    </div>
  );
}
