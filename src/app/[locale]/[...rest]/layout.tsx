import type { Metadata } from "next";

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string; rest: string[] }>;
};

export async function generateMetadata({
  params,
}: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const title = locale === "en" ? "Page not found" : "Halaman tidak ditemukan";

  return {
    title,
    description: dict.notFound.description,
    robots: { index: false, follow: true },
  };
}

export default function CatchAllLayout({ children }: LayoutProps) {
  return children;
}
