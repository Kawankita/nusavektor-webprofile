"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { SectionHead } from "@/components/sections/section-head";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const { dict } = useI18n();
  const copy = dict.servicesPage.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-page py-16 lg:py-24">
      <SectionHead index="FAQ" label={copy.eyebrow} heading={copy.heading} />
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="type-body text-ink-muted">
            {dict.contact.sidebar.responseDesc}
          </p>
        </div>
        <div className="lg:col-span-9">
          {copy.items.map((item, index) => {
            const isOpen = index === open;
            return (
              <div key={item.q} className="border-t border-line last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="type-mono text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-base font-semibold leading-snug tracking-[-0.015em] transition-colors sm:text-lg",
                        isOpen ? "text-ink" : "text-ink-soft group-hover:text-ink",
                      )}
                    >
                      {item.q}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isOpen
                        ? "border-brand bg-brand text-white"
                        : "border-line text-ink-muted group-hover:border-line-strong",
                    )}
                  >
                    <Plus
                      className={cn(
                        "size-3.5 transition-transform duration-300",
                        isOpen && "rotate-45",
                      )}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-5 pl-9 text-sm leading-relaxed text-ink-soft">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
