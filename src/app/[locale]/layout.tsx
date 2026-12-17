import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import "../globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "@/components/providers/providers";
import {
  htmlLang,
  isLocale,
  locales,
  ogLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const canonical = `${site.url}/${locale}`;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${dict.meta.defaultTitle} — ${site.name}`,
      template: `%s — ${site.name}`,
    },
    description: dict.meta.defaultDescription,
    applicationName: site.name,
    authors: [{ name: site.legalName, url: site.url }],
    creator: site.legalName,
    publisher: site.legalName,
    keywords: dict.meta.keywords,
    category: "business",
    alternates: {
      canonical,
      languages: {
        id: `${site.url}/id`,
        en: `${site.url}/en`,
        "x-default": `${site.url}/id`,
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locale === "id" ? [ogLocale.en] : [ogLocale.id],
      url: canonical,
      title: `${dict.meta.defaultTitle} — ${site.name}`,
      description: dict.meta.defaultDescription,
      images: [
        {
          url: `${site.url}${site.ogImage}`,
          width: 1800,
          height: 1200,
          alt: site.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dict.meta.defaultTitle} — ${site.name}`,
      description: dict.meta.defaultDescription,
      images: [`${site.url}${site.ogImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    manifest: "/manifest.webmanifest",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);
  const jsonLd = organizationJsonLd(locale as Locale, dict.meta.defaultDescription);

  return (
    <html
      lang={htmlLang[locale as Locale]}
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="grain-overlay min-h-dvh bg-canvas font-sans text-ink antialiased">
        <Providers locale={locale as Locale} dict={dict}>
          <a
            href="#main"
            className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-sm text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {dict.common.skipToContent}
          </a>
          <ScrollProgress />
          <div id="top" />
          <SiteHeader />
          <main id="main" className="relative">
            {children}
          </main>
          <SiteFooter locale={locale as Locale} dict={dict} />
          <FloatingWhatsApp />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
