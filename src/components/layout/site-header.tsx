"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";
import { ButtonLink } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";
import { site, whatsappUrl } from "@/lib/site";

export function SiteHeader() {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const base = `/${locale}`;

  const navItems = [
    { label: dict.nav.about, href: `${base}/tentang-kami` },
    { label: dict.nav.services, href: `${base}/layanan` },
    { label: dict.nav.process, href: `${base}#proses` },
    { label: dict.nav.partners, href: `${base}#mitra` },
    { label: dict.nav.contact, href: `${base}/kontak` },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled || open
            ? "border-line bg-canvas/85 backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/70"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-page grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center">
            <Logo href={base} />
          </div>

          <nav
            aria-label={dict.common.menu}
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "type-label relative py-1 transition-colors duration-200",
                    active
                      ? "text-ink"
                      : "text-ink-soft hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand transition-all duration-300",
                      active ? "scale-100 opacity-100" : "scale-0 opacity-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <LanguageSwitcher className="hidden md:inline-flex" />
            <ThemeToggle className="hidden md:inline-flex" />
            <ButtonLink
              href={`${base}/kontak`}
              variant="primary"
              size="sm"
              icon="up-right"
              className="hidden h-10 px-5 sm:inline-flex"
            >
              {dict.header.cta}
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={dict.common.openMenu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-elevated lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[80] lg:hidden">
            <motion.button
              type="button"
              aria-label={dict.common.closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-default bg-black/45 backdrop-blur-[2px]"
            />

            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label={dict.header.drawerTitle}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-[min(88vw,390px)] flex-col border-l border-line bg-canvas"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <Logo href={base} size="sm" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={dict.common.closeMenu}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-elevated"
                >
                  <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <div className="flex items-center justify-between">
                  <span className="type-mono text-ink-muted">
                    {dict.header.drawerTitle}
                  </span>
                  <span className="type-mono text-ink-muted">
                    {dict.header.drawerSubtitle}
                  </span>
                </div>

                <nav className="mt-5 flex flex-col" aria-label={dict.common.menu}>
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + index * 0.045,
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between border-b border-line py-3.5"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="type-mono text-ink-muted">
                            0{index + 1}
                          </span>
                          <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-brand-ink">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-4 text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink
                    href={`${base}/kontak`}
                    variant="primary"
                    size="lg"
                    icon="up-right"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    {dict.header.cta}
                  </ButtonLink>
                  <a
                    href={whatsappUrl(dict.whatsapp.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-full border border-line text-[11px] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:border-line-strong hover:bg-elevated"
                  >
                    <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    {dict.common.whatsapp}
                  </a>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 transition-colors hover:border-line-strong"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                      <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block type-label text-ink-muted">{dict.common.email}</span>
                      <span className="mt-0.5 block break-all text-xs text-ink">
                        {site.email}
                      </span>
                    </span>
                  </a>
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 transition-colors hover:border-line-strong"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                      <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block type-label text-ink-muted">{dict.common.call}</span>
                      <span className="mt-0.5 block text-xs tabular-nums text-ink">
                        {site.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </div>

                <p className="mt-4 type-mono text-ink-muted">
                  {dict.header.menuNote}
                </p>
              </div>

              <div className="border-t border-line px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="type-label text-ink-muted">
                    {dict.common.language} / {dict.common.theme}
                  </span>
                  <div className="flex items-center gap-2">
                    <LanguageSwitcher pillId="activeLangPillDrawer" size="sm" />
                    <ThemeToggle />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between type-mono text-ink-muted">
                  <span>{dict.header.hoursLabel}</span>
                  <span>{dict.header.hoursValue}</span>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
