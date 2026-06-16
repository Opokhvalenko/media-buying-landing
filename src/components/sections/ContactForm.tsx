"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/FormField";
import type { Locale } from "@/content";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";

type FormContent = SiteContent["contact"]["form"];

const buildSchema = (f: FormContent) =>
  z.object({
    firstName: z.string().min(1, f.required),
    lastName: z.string().min(1, f.required),
    email: z.string().min(1, f.required).email(f.invalidEmail),
    company: z.string().optional(),
    messenger: z.string().optional(),
    vertical: z.string().min(1, f.required),
    budget: z.string().optional(),
    message: z.string().min(1, f.required),
    consent: z.literal(true, { message: f.consentRequired }),
  });

type FormValues = z.infer<ReturnType<typeof buildSchema>>;

export function ContactForm({ content: f, locale }: { content: FormContent; locale: Locale }) {
  const schema = useMemo(() => buildSchema(f), [f]);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  const onSubmit = async () => {
    // Імітація відправки (без бекенду). Структура готова під реальний API:
    // тут буде fetch("/api/contact"), що кидає при не-ok відповіді → ловимо в catch.
    setSubmitError(false);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      // await fetch(...) → if (!res.ok) throw new Error("Request failed");
    } catch {
      // Кидаємо далі, щоб RHF не вважав сабміт успішним (isSubmitSuccessful лишився false).
      setSubmitError(true);
      throw new Error("submit-failed");
    }
  };

  return (
    <div className="rounded-[28px] border border-line bg-bg-card px-10 py-11 max-[768px]:px-[22px] max-[768px]:py-7">
      <h3 className="mb-7 font-head text-[1.35rem] font-bold">{f.heading}</h3>

      {isSubmitSuccessful ? (
        <div
          className="rounded-[14px] border border-[rgba(60,180,100,0.3)] bg-[rgba(60,180,100,0.1)] px-[22px] py-[18px] text-center text-[0.93rem] leading-[1.6] text-success"
          role="status"
        >
          {f.success}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {submitError && (
            <div
              className="mb-6 rounded-[14px] border border-[rgba(232,112,96,0.3)] bg-[rgba(232,112,96,0.1)] px-[22px] py-[14px] text-center text-[0.88rem] leading-[1.6] text-danger"
              role="alert"
            >
              {f.error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 max-[768px]:grid-cols-1">
            <TextField
              id="firstName"
              label={f.firstName}
              required
              placeholder={f.firstNamePlaceholder}
              error={errors.firstName?.message}
              registration={register("firstName")}
            />
            <TextField
              id="lastName"
              label={f.lastName}
              required
              placeholder={f.lastNamePlaceholder}
              error={errors.lastName?.message}
              registration={register("lastName")}
            />
          </div>

          <TextField
            id="email"
            type="email"
            label={f.email}
            required
            placeholder={f.emailPlaceholder}
            error={errors.email?.message}
            registration={register("email")}
          />
          <TextField
            id="company"
            label={f.company}
            placeholder={f.companyPlaceholder}
            error={errors.company?.message}
            registration={register("company")}
          />
          <TextField
            id="messenger"
            label={f.messenger}
            placeholder={f.messengerPlaceholder}
            error={errors.messenger?.message}
            registration={register("messenger")}
          />
          <SelectField
            id="vertical"
            label={f.vertical}
            required
            placeholder={f.verticalPlaceholder}
            options={f.verticalOptions}
            error={errors.vertical?.message}
            registration={register("vertical")}
          />
          <SelectField
            id="budget"
            label={f.budget}
            placeholder={f.budgetPlaceholder}
            options={f.budgetOptions}
            error={errors.budget?.message}
            registration={register("budget")}
          />
          <TextAreaField
            id="message"
            label={f.message}
            required
            placeholder={f.messagePlaceholder}
            error={errors.message?.message}
            registration={register("message")}
          />

          <div className="mb-7 flex items-start gap-2.5">
            <input
              id="consent"
              type="checkbox"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-[3px] w-auto flex-shrink-0 accent-gold"
              {...register("consent")}
            />
            <label htmlFor="consent" className="text-[0.8rem] font-normal leading-[1.6] text-t2">
              {f.consentPrefix}
              <Link
                href={withLocale(locale, "/privacy-policy")}
                className="text-gold-lt hover:text-gold"
              >
                {f.privacy}
              </Link>
              {f.and}
              <Link href={withLocale(locale, "/terms")} className="text-gold-lt hover:text-gold">
                {f.terms}
              </Link>
              {f.consentSuffix}
            </label>
          </div>
          {errors.consent && (
            <p id="consent-error" role="alert" className="-mt-5 mb-5 text-[0.75rem] text-danger">
              {errors.consent.message}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? f.submitting : f.submit}
            {!isSubmitting && <ArrowIcon />}
          </Button>
        </form>
      )}
    </div>
  );
}
