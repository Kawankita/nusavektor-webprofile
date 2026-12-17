import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Compass,
  Flag,
  Lock,
  Target,
  Users,
} from "lucide-react";
import { notFound } from "next/navigation";
import Image from "next/image";

import { LinkedInIcon } from "@/components/ui/brand-icons";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHead } from "@/components/sections/section-head";
import { SectionLabel } from "@/components/ui/section-label";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { image } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const teamImages = [
  "team-arga.webp",
  "team-nadia.webp",
  "team-raka.webp",
  "team-sinta.webp",
] as const;

const certIcons = [BadgeCheck, Lock, Award, Compass];

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildMetadata({
    locale,
    title: dict.about.meta.title,
    description: dict.about.meta.description,
    path: "/tentang-kami",
    image: site.ogImage,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const about = dict.about;
  const heroImage = image("operations-floor.webp");

  return (
    <>
      <PageHero
        index="01"
        eyebrow={about.hero.eyebrow}
        title={about.hero.title as Array<{ text: string; accent?: boolean }>}
        description={about.hero.description}
        note={dict.common.established}
        aside={
          <div>
            <div className="relative">
              <ParallaxImage
                src={heroImage.src}
                alt={about.hero.imageAlt}
                blurDataURL={heroImage.blurDataURL}
                sizes="(min-width: 1024px) 30vw, 100vw"
                strength={5}
                wrapperClassName="aspect-[4/3] rounded-2xl border border-line lg:aspect-[5/4]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/45 via-transparent to-transparent"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 backdrop-blur-md">
                <span className="type-mono text-white/85">{about.hero.badgeTitle}</span>
                <span className="type-mono text-white/55">{about.hero.badgeSub}</span>
              </div>
            </div>
            <dl className="mt-3 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface">
              {about.hero.facts.map((fact) => (
                <div key={fact.label} className="px-3 py-3">
                  <dd className="font-display text-lg font-semibold tracking-[-0.03em] text-ink">
                    {fact.value}
                  </dd>
                  <dt className="mt-0.5 type-mono text-[9px] text-ink-muted">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-anchor p-6 text-on-anchor lg:sticky lg:top-28 lg:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 size-48 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--brand-red-glow) 0%, transparent 70%)",
                }}
              />
              <span aria-hidden="true" className="relative font-display text-5xl leading-none text-brand-ink">
                &ldquo;
              </span>
              <blockquote className="relative mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-white lg:text-2xl">
                {about.story.quote}
              </blockquote>
              <div className="relative mt-8 border-t border-white/10 pt-4">
                <p className="type-mono text-white/55">{about.story.quoteBy}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionLabel index="01.1">{about.story.eyebrow}</SectionLabel>
            <h2 className="type-h2 mt-4 max-w-[20ch] text-ink">{about.story.heading}</h2>
            <div className="mt-5 flex flex-col gap-4">
              {about.story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body max-w-2xl text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand-ink">
                  <Target className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-3 type-mono text-brand-ink">{about.visionMission.visionLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {about.visionMission.vision}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand-ink">
                  <Flag className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-3 type-mono text-brand-ink">{about.visionMission.missionLabel}</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {about.visionMission.mission.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft"
                    >
                      <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-14 lg:py-20">
        <div className="container-page">
          <SectionHead
            index="01.2"
            label={about.values.eyebrow}
            heading={about.values.heading}
          />
          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {about.values.items.map((value, index) => (
              <article
                key={value.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-canvas p-6 transition-colors duration-300 hover:border-line-strong hover:bg-elevated"
              >
                <span className="type-mono text-ink-muted">0{index + 1}</span>
                <div className="mt-8">
                  <h3 className="type-h3 text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{value.desc}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sertifikasi" className="container-page scroll-mt-24 py-14 lg:py-20">
        <SectionHead
          index="01.3"
          label={about.certifications.eyebrow}
          heading={about.certifications.heading}
          description={about.certifications.description}
        />
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          {about.certifications.items.map((item, index) => {
            const Icon = certIcons[index % certIcons.length] ?? BadgeCheck;
            return (
              <article
                key={item.name}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-xl border border-line bg-canvas text-brand-ink">
                      <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="type-title text-ink">{item.name}</h3>
                      <p className="type-mono text-ink-muted">{item.issuer}</p>
                    </div>
                  </div>
                  <span className="type-mono text-ink-muted">{item.year}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-surface py-14 lg:py-20">
        <div className="container-page">
          <SectionHead
            index="01.4"
            label={about.timeline.eyebrow}
            heading={about.timeline.heading}
          />
          <div className="mt-9 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-full min-h-[180px] overflow-hidden rounded-2xl border border-line">
                <Image
                  src={image("rack-studio.webp").src}
                  alt={dict.trust.miniImageAlt}
                  width={image("rack-studio.webp").width}
                  height={image("rack-studio.webp").height}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
                  <p className="type-mono text-white/80">{dict.footer.coordinate}</p>
                </div>
              </div>
            </div>
            <ol className="lg:col-span-8">
              {about.timeline.items.map((item, index) => (
                <li
                  key={item.year}
                  className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-4 first:border-t sm:grid-cols-[auto_1fr_auto]"
                >
                  <span className="type-metric text-lg tabular-nums text-brand-ink">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="type-title text-ink">{item.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                  </div>
                  <span className="hidden type-mono text-ink-muted sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="container-page py-14 lg:py-20">
        <SectionHead
          index="01.5"
          label={about.team.eyebrow}
          heading={about.team.heading}
          description={about.team.description}
          action={
            <span className="inline-flex items-center gap-2 type-mono text-ink-muted">
              <Users className="size-3.5 text-brand-ink" strokeWidth={1.5} aria-hidden="true" />
              {about.hero.facts[1]?.value} {about.hero.facts[1]?.label}
            </span>
          }
        />

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {about.team.members.map((member, index) => {
            const portrait = image(teamImages[index] ?? teamImages[0]);
            return (
              <article
                key={member.name}
                className="group relative overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-anchor">
                  <Image
                    src={portrait.src}
                    alt={`${member.name} — ${member.role}`}
                    width={portrait.width}
                    height={portrait.height}
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 48vw, 100vw"
                    placeholder="blur"
                    blurDataURL={portrait.blurDataURL}
                    className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 will-change-transform group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-2 py-1 type-mono text-white/80 backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${about.team.linkedinLabel} — ${member.name}`}
                    className="absolute bottom-3 right-3 inline-flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <LinkedInIcon className="size-3.5" />
                  </a>
                </div>
                <div className="p-4">
                  <h3 className="type-title text-ink">{member.name}</h3>
                  <p className="mt-0.5 type-mono text-brand-ink">{member.role}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{member.bio}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4">
          <p className="max-w-xl text-sm text-ink-soft">{about.team.description}</p>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 type-label text-ink transition-colors hover:text-brand-ink"
          >
            {dict.footer.social.linkedin}
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
