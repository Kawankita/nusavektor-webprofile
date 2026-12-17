"use client";

import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { useI18n } from "@/components/providers/i18n-provider";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/use-mounted";

export function ThemeToggle({ className }: { className?: string }) {
  const { dict } = useI18n();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={dict.common.switchTheme}
      title={dict.common.switchTheme}
      className={cn(
        "relative inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-300 hover:border-line-strong hover:bg-elevated",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? (isDark ? "moon" : "sun") : "placeholder"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          {mounted ? (
            isDark ? (
              <Moon className="size-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Sun className="size-4" strokeWidth={1.5} aria-hidden="true" />
            )
          ) : (
            <span className="size-4" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
