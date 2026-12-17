import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

type PageProps = {
  params: Promise<{ locale: string; rest: string[] }>;
};

export default async function CatchAllPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  notFound();
}
