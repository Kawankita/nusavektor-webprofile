import type { Locale } from "@/i18n/config";

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  sla: string;
  deliverables: string[];
  iconName: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  meta: string;
  description: string;
}

export interface ContactPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  serviceInterest: string;
  message: string;
  consent: boolean;
  captchaToken: string;
  locale: Locale;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface KpiItem {
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface Office {
  city: string;
  label: string;
  address: string;
  phone: string;
}
