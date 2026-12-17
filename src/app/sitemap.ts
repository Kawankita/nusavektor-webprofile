import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";
import { site } from "@/lib/site";

const paths = [
  "",
  "/tentang-kami",
  "/layanan",
  "/kontak",
  "/kebijakan-privasi",
  "/syarat-ketentuan",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: {
          id: `${site.url}/id${path}`,
          en: `${site.url}/en${path}`,
          "x-default": `${site.url}/id${path}`,
        },
      },
    })),
  );
}
