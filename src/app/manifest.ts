import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.legalName}`,
    short_name: site.name,
    description:
      "B2B strategy and operations consultancy in Jakarta — process audits, digital transformation, executive analytics, and SLA governance.",
    start_url: "/id",
    display: "standalone",
    background_color: "#f7f8fa",
    theme_color: "#e1251b",
    lang: "id",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
