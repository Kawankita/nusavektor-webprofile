import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

type LegalContent = Dictionary["legal"]["privacy"];

export function LegalPage({
  locale,
  dict,
  content,
  kind,
}: {
  locale: Locale;
  dict: Dictionary;
  content: LegalContent;
  kind: "privacy" | "terms";
}) {
  const sections = content.sections;

  return (
    <>
      <PageHero
        index={kind === "privacy" ? "LEGAL / 01" : "LEGAL / 02"}
        eyebrow={content.title}
        title={[{ text: content.title }]}
        description={content.intro}
        note={`${dict.legal.updatedLabel}: ${content.updated}`}
      />

      <div className="container-page pb-16 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 hidden rounded-2xl border border-line bg-surface p-5 lg:block">
              <p className="type-mono text-ink-muted">{dict.legal.updatedLabel}</p>
              <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                {content.updated}
              </p>
              <div className="my-4 hairline" />
              <ol className="flex flex-col gap-2.5">
                {sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="text-[13px] leading-snug text-ink-soft transition-colors hover:text-ink"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <article className="lg:col-span-8">
            <div className="flex flex-col gap-8">
              {sections.map((section) => (
                <section
                  key={section.heading}
                  id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  className="scroll-mt-28 border-t border-line pt-6 first:border-t-0 first:pt-0"
                >
                  <h2 className="type-h3 text-ink">{section.heading}</h2>
                  <div className="mt-3 flex flex-col gap-3">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="type-body text-ink-soft">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>

      <CtaBand locale={locale} dict={dict} variant="plain" />
    </>
  );
}
