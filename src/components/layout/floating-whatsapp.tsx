"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { whatsappUrl } from "@/lib/site";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.45 7.52L3.5 20.5l1.43-4.47A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M8.85 7.7c.2-.45.4-.46.66-.47l.54-.01c.18 0 .4.03.6.5.2.5.7 1.7.76 1.82.06.12.1.27.01.44-.09.17-.14.27-.27.42l-.4.46c-.13.15-.27.31-.12.56.15.25.68 1.12 1.46 1.81.99.88 1.82 1.16 2.08 1.29.26.13.4.11.56-.06.15-.18.64-.74.81-.99.17-.25.34-.2.57-.12.23.09 1.45.68 1.7.8.25.13.42.19.48.29.06.1.06.6-.14 1.19-.2.58-1.16 1.11-1.6 1.18-.42.07-.95.1-1.53-.09-.36-.12-.82-.27-1.41-.53-2.47-1.07-4.09-3.56-4.21-3.72-.12-.16-.99-1.32-.99-2.51 0-1.2.62-1.78.85-2.03.22-.25.49-.31.65-.31Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const { dict } = useI18n();
  const [showTip, setShowTip] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const openChat = () => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("layanan");
    const service = slug
      ? dict.services.items.find((item) => item.slug === slug)
      : undefined;
    const message = service
      ? `${dict.whatsapp.servicePrefix} ${service.title}. ${dict.whatsapp.closing}`
      : dict.whatsapp.message;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 lg:bottom-6 lg:right-6"
        >
          <AnimatePresence>
            {showTip ? (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="hidden rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium text-ink shadow-[0_10px_30px_-18px_rgba(20,21,24,0.5)] sm:block"
              >
                {dict.whatsapp.tooltip}
              </motion.span>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={openChat}
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
            onFocus={() => setShowTip(true)}
            onBlur={() => setShowTip(false)}
            aria-label={`${dict.whatsapp.label} — ${dict.whatsapp.tooltip}`}
            className="group relative inline-flex size-12 items-center justify-center rounded-full border border-white/10 bg-anchor text-white shadow-[0_18px_40px_-18px_rgba(20,21,24,0.7)] transition-colors duration-300 hover:bg-brand lg:size-[52px]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-brand/40 animate-pulse-ring"
            />
            <WhatsAppGlyph className="relative size-5" />
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-canvas bg-brand" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
