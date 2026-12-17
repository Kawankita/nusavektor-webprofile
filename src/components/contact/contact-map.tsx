import { ExternalLink, MapPin } from "lucide-react";

import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

export function ContactMap({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const map = dict.contact.map;
  const src = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapsQuery,
  )}&z=16&output=embed`;

  return (
    <section className="container-page pb-16 lg:pb-24">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-8">
          <iframe
            title={`${map.title} — Google Maps`}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[340px] w-full grayscale-[0.35] contrast-[1.02] sm:h-[420px] dark:grayscale-[0.5] dark:invert-[0.9] dark:hue-rotate-180"
          />
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 lg:col-span-4">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              <span className="type-mono text-brand-ink">
                {locale === "id" ? "Lokasi" : "Location"}
              </span>
            </div>
            <h2 className="type-h3 mt-3 text-ink">{map.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{map.desc}</p>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
              <p className="type-mono text-ink-muted">{map.addressLabel}</p>
              <p className="mt-1.5 flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                <MapPin
                  className="mt-0.5 size-3.5 shrink-0 text-brand-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {site.address.full}
              </p>
            </div>
          </div>

          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center justify-between gap-3 rounded-full border border-line px-4 py-2.5 type-label text-ink transition-colors hover:border-line-strong hover:bg-elevated"
          >
            {map.cta}
            <ExternalLink
              className="size-3.5 text-brand-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
