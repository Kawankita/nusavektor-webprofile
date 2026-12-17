"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { useI18n } from "@/components/providers/i18n-provider";
import { TurnstileWidget } from "@/components/contact/turnstile";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  createContactFormSchema,
  type ContactFormValues,
} from "@/lib/validation";

const inputBase =
  "h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15";

const labelBase = "mb-1.5 flex items-center gap-1 type-label text-ink-soft";

export function ContactForm() {
  const { locale, dict } = useI18n();
  const copy = dict.contact.form;
  const errorsCopy = copy.errors;
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState(false);

  const schema = useMemo(
    () =>
      createContactFormSchema({
        name: errorsCopy.name,
        company: errorsCopy.company,
        email: errorsCopy.email,
        phone: errorsCopy.phone,
        service: errorsCopy.service,
        message: errorsCopy.message,
        consent: errorsCopy.consent,
      }),
    [errorsCopy],
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      companyName: "",
      businessEmail: "",
      phone: "",
      serviceInterest: "",
      message: "",
      consent: false,
      captchaToken: "",
      website: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("layanan");
    if (!slug) return;
    const match = dict.services.items.find((item) => item.slug === slug);
    setValue("serviceInterest", match ? match.title : copy.other);
  }, [copy.other, dict.services.items, setValue]);

  const onSubmit: SubmitHandler<ContactFormValues> = async (values) => {
    setServerError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          captchaToken,
          locale,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { message?: string }
          | null;
        throw new Error(payload?.message || errorsCopy.generic);
      }

      setStatus("success");
      reset();
      setCaptchaToken("");
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error && error.message ? error.message : errorsCopy.generic,
      );
    }
  };

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-line bg-surface p-7 lg:p-9">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
          <CheckCircle2 className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="type-h3 mt-5 text-ink">{copy.successTitle}</h3>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-soft">
          {copy.successDesc}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setStatus("idle")}
          >
            {copy.reset}
          </Button>
          <Link
            href={`/${locale}/layanan`}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 type-label text-brand-ink transition-colors hover:text-brand-ink-hover"
          >
            {dict.common.allServices}
            <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="min-w-0 rounded-2xl border border-line bg-surface p-6 lg:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="type-h3 text-ink">{copy.title}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{copy.desc}</p>
        </div>
        <ShieldCheck
          className="hidden size-6 shrink-0 text-brand-ink sm:block"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelBase}>
            {copy.name}
            <span className="text-brand-ink">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder={copy.placeholders.name}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={cn(inputBase, errors.fullName && "border-brand")}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-brand-ink">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="companyName" className={labelBase}>
            {copy.company}
            <span className="text-brand-ink">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder={copy.placeholders.company}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? "companyName-error" : undefined}
            className={cn(inputBase, errors.companyName && "border-brand")}
            {...register("companyName")}
          />
          {errors.companyName ? (
            <p id="companyName-error" className="mt-1.5 text-xs text-brand-ink">
              {errors.companyName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="businessEmail" className={labelBase}>
            {copy.email}
            <span className="text-brand-ink">*</span>
          </label>
          <input
            id="businessEmail"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={copy.placeholders.email}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined}
            className={cn(inputBase, errors.businessEmail && "border-brand")}
            {...register("businessEmail")}
          />
          {errors.businessEmail ? (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-brand-ink">
              {errors.businessEmail.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className={labelBase}>
            {copy.phone}
            <span className="text-brand-ink">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={copy.placeholders.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(inputBase, errors.phone && "border-brand")}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs text-brand-ink">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="serviceInterest" className={labelBase}>
          {copy.service}
          <span className="text-brand-ink">*</span>
        </label>
        <div className="relative">
          <select
            id="serviceInterest"
            aria-invalid={Boolean(errors.serviceInterest)}
            aria-describedby={errors.serviceInterest ? "serviceInterest-error" : undefined}
            className={cn(
              inputBase,
              "appearance-none pr-9",
              errors.serviceInterest && "border-brand",
            )}
            {...register("serviceInterest")}
          >
            <option value="">{copy.servicePlaceholder}</option>
            {dict.services.items.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value={copy.other}>{copy.other}</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
        {errors.serviceInterest ? (
          <p id="serviceInterest-error" className="mt-1.5 text-xs text-brand-ink">
            {errors.serviceInterest.message}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="message" className={labelBase}>
          {copy.message}
          <span className="text-brand-ink">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder={copy.placeholders.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            "w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm leading-relaxed text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15",
            errors.message && "border-brand",
          )}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-brand-ink">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="mt-5">
        <label
          htmlFor="consent"
          className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft"
        >
          <input
            id="consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 rounded border-line text-brand-ink accent-[var(--brand-red)]"
            {...register("consent")}
          />
          <span>
            {copy.consent}{" "}
            <Link
              href={`/${locale}/kebijakan-privasi`}
              className="link-underline font-medium text-ink"
            >
              {copy.consentLink}
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-1.5 text-xs text-brand-ink">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <TurnstileWidget
        onToken={(token) => {
          setCaptchaToken(token);
          setCaptchaError(false);
        }}
        onError={() => setCaptchaError(true)}
      />
      {captchaError ? (
        <p className="mt-2 text-xs text-brand-ink">{errorsCopy.captcha}</p>
      ) : null}

      {status === "error" ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-brand/30 bg-brand/5 px-3.5 py-2.5 text-xs leading-relaxed text-brand-ink"
        >
          {serverError || errorsCopy.generic}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
              {copy.submitting}
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </>
          )}
        </Button>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted">
            <Lock className="size-3" strokeWidth={1.5} aria-hidden="true" />
            {copy.privacyNote}
          </span>
          <span className="type-mono text-ink-muted">{copy.responseNote}</span>
        </div>
      </div>
    </form>
  );
}
