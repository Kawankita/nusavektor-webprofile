function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://nusavektor.co.id";
}

export const site = {
  name: "NusaVektor",
  legalName: "PT NusaVektor Konsultama",
  url: resolveSiteUrl(),
  email: "hello@nusavektor.co.id",
  procurementEmail: "procurement@nusavektor.co.id",
  privacyEmail: "privacy@nusavektor.co.id",
  phoneDisplay: "+62 21 5060 2006",
  phoneHref: "tel:+622150602006",
  whatsappDisplay: "+62 811 900 2006",
  whatsappNumber: "628119002006",
  address: {
    street: "Menara Sentraya, Lt. 18, Jl. Jend. Sudirman Kav. 52–53",
    locality: "Jakarta Selatan",
    region: "DKI Jakarta",
    postalCode: "12190",
    country: "ID",
    full: "Menara Sentraya, Lt. 18, Jl. Jend. Sudirman Kav. 52–53, Jakarta Selatan 12190, Indonesia",
  },
  geo: { latitude: -6.2249, longitude: 106.809 },
  mapsQuery:
    "Menara Sentraya, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Menara+Sentraya+Jl.+Jend.+Sudirman+Kav.+52-53+Jakarta+Selatan",
  social: {
    linkedin: "https://www.linkedin.com/company/nusavektor",
    instagram: "https://www.instagram.com/nusavektor",
  },
  founded: "2006",
  ogImage: "/images/hero-operations.webp",
  ogImageAlt:
    "Warehouse aisle with tall pallet racks under industrial lighting",
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
