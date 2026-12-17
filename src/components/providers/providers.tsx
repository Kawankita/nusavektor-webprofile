"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

import { I18nProvider } from "./i18n-provider";
import { SmoothScrollProvider } from "./smooth-scroll-provider";

type ProvidersProps = {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
};

export function Providers({ locale, dict, children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <MotionConfig reducedMotion="user">
        <I18nProvider locale={locale} dict={dict}>
          <SmoothScrollProvider />
          {children}
        </I18nProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
