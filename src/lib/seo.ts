import type { Metadata } from "next";

import { ogLocale, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";

type MetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

const languages = (path: string) => ({
  id: `${site.url}/id${path}`,
  en: `${site.url}/en${path}`,
  "x-default": `${site.url}/id${path}`,
});

export function buildMetadata({
  locale,
  title,
  description,
  path = "",
  image = site.ogImage,
  imageAlt = site.ogImageAlt,
  absoluteTitle = false,
  noIndex = false,
}: MetadataInput): Metadata {
  const canonical = `${site.url}/${locale}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: languages(path),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locale === "id" ? [ogLocale.en] : [ogLocale.id],
      url: canonical,
      title,
      description,
      images: [{ url: imageUrl, width: 1800, height: 1200, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        foundingDate: site.founded,
        email: site.email,
        telephone: site.phoneDisplay,
        sameAs: [site.social.linkedin, site.social.instagram],
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: site.phoneDisplay,
            email: site.procurementEmail,
            availableLanguage: ["id", "en"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#business`,
        name: site.name,
        description,
        url: site.url,
        image: `${site.url}${site.ogImage}`,
        priceRange: "$$$",
        areaServed: ["Indonesia", "Southeast Asia"],
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.geo.latitude,
          longitude: site.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "18:00",
          },
        ],
        inLanguage: locale,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: locale,
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}
