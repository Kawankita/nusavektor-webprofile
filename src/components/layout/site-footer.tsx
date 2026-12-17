import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

import { InstagramIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Logo } from "@/components/ui/logo";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

type SiteFooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const base = `/${locale}`;

  const companyLinks = [
    { label: dict.nav.about, href: `${base}/tentang-kami` },
    { label: dict.nav.services, href: `${base}/layanan` },
    { label: dict.nav.process, href: `${base}#proses` },
    { label: dict.nav.partners, href: `${base}#mitra` },
    { label: dict.nav.contact, href: `${base}/kontak` },
  ];

  const serviceLinks = dict.services.items.map((item) => ({
    label: item.title,
    href: `${base}/layanan#${item.slug}`,
  }));

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo href={base} size="lg" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
              {dict.footer.blurb}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.social.linkedin}
                className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.social.instagram}
                className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
              >
                <InstagramIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:pl-2">
            <h2 className="type-label text-ink-muted">{dict.footer.columns.company}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-label text-ink-muted">{dict.footer.columns.services}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-label text-ink-muted">{dict.footer.columns.contact}</h2>
            <address className="mt-4 flex flex-col gap-3 not-italic">
              <p className="flex items-start gap-2.5 text-sm text-ink-soft">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  {dict.footer.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-sm text-ink-soft transition-colors hover:text-ink"
              >
                <Phone className="size-4 shrink-0 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 text-sm text-ink-soft transition-colors hover:text-ink"
              >
                <Mail className="size-4 shrink-0 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
                {site.email}
              </a>
            </address>
            <p className="mt-4 type-mono text-ink-muted">{dict.footer.hours}</p>
          </div>
        </div>

        <div aria-hidden="true" className="mt-12 select-none overflow-hidden">
          <p className="font-display text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.06em] text-ink/[0.045] before:content-['NUSAVEKTOR'] dark:text-ink/[0.07]" />
        </div>

        <div className="mt-8 hairline" />

        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="type-mono text-ink-muted">{dict.footer.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={`${base}/kebijakan-privasi`}
              className="type-mono text-ink-muted transition-colors hover:text-ink"
            >
              {dict.footer.legal.privacy}
            </Link>
            <Link
              href={`${base}/syarat-ketentuan`}
              className="type-mono text-ink-muted transition-colors hover:text-ink"
            >
              {dict.footer.legal.terms}
            </Link>
            <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
            <span className="type-mono text-ink-muted">{dict.footer.coordinate}</span>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 type-mono text-ink transition-colors hover:text-brand-ink"
            >
              {dict.footer.backTop}
              <ArrowUp
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
