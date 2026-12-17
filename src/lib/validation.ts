import { z } from "zod";

import type { Locale } from "@/i18n/config";

export type ContactFieldErrors = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: string;
};

const indonesianPhone = /^(?:\+62|62|0)\s?8(?:[\s.-]?\d){7,12}$/;

export type ContactFormValues = {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  serviceInterest: string;
  message: string;
  consent: boolean;
  captchaToken?: string;
  website?: string;
};

export function createContactFormSchema(errors: ContactFieldErrors) {
  return z.object({
    fullName: z.string().trim().min(2, errors.name).max(120, errors.name),
    companyName: z.string().trim().min(2, errors.company).max(160, errors.company),
    businessEmail: z
      .string()
      .trim()
      .toLowerCase()
      .max(200, errors.email)
      .pipe(z.email(errors.email)),
    phone: z
      .string()
      .trim()
      .max(30, errors.phone)
      .refine((value) => indonesianPhone.test(value), errors.phone),
    serviceInterest: z.string().trim().min(1, errors.service).max(80),
    message: z.string().trim().min(20, errors.message).max(1200, errors.message),
    consent: z.boolean().refine((value) => value === true, errors.consent),
    captchaToken: z.string().max(4096).optional(),
    website: z.string().max(0).optional(),
  });
}

export function createContactApiSchema(errors: ContactFieldErrors) {
  return createContactFormSchema(errors).extend({
    captchaToken: z.string().max(4096).optional().default(""),
    // Honeypot accepts any string so the route can silently discard bot submissions.
    website: z.string().max(500).optional().default(""),
    locale: z.enum(["id", "en"]).optional().default("id"),
  });
}

export const contactSchemaMessages = {
  id: {
    name: "Nama minimal 2 karakter.",
    company: "Nama perusahaan minimal 2 karakter.",
    email: "Masukkan email bisnis yang valid.",
    phone: "Gunakan nomor Indonesia, mis. 0812 3456 7890.",
    service: "Pilih salah satu layanan.",
    message: "Ceritakan kebutuhan Anda minimal 20 karakter.",
    consent: "Persetujuan privasi diperlukan.",
  },
  en: {
    name: "Name must be at least 2 characters.",
    company: "Company name must be at least 2 characters.",
    email: "Enter a valid business email.",
    phone: "Use an Indonesian number, e.g. 0812 3456 7890.",
    service: "Please choose a service.",
    message: "Tell us at least 20 characters about your needs.",
    consent: "Privacy consent is required.",
  },
} satisfies Record<Locale, ContactFieldErrors>;

export function normalizePhone(value: string): string {
  const cleaned = value.replace(/[\s().-]/g, "");
  if (cleaned.startsWith("+62")) return `0${cleaned.slice(3)}`;
  if (cleaned.startsWith("62")) return `0${cleaned.slice(2)}`;
  return cleaned;
}
