"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { contactFormSchema } from "@/lib/contactForm.schema";
import type { ContactFormInput } from "@/types/contact.types";
import { cn } from "@/lib/cn";

const fieldClass =
  "w-full rounded-lg border-y border-r border-zinc-200/90 border-l-[3px] border-l-[var(--secondary-color)] bg-[#f5f5f8] py-3.5 pl-4 pr-4 text-[15px] text-[#2f2f3c] outline-none transition placeholder:text-zinc-400 focus:border-zinc-300 focus:ring-2 focus:ring-[var(--secondary-color)]/20";

type ContactFormValues = ContactFormInput;
type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});

  function setFieldValue<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSubmitted(false);
  }

  function mapZodIssuesToErrors(issues: { path: PropertyKey[]; message: string }[]) {
    const nextErrors: ContactFormErrors = {};
    for (const issue of issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !(field in nextErrors)) {
        nextErrors[field as keyof ContactFormValues] = issue.message;
      }
    }
    return nextErrors;
  }

  return (
    <section className="bg-white py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle subtitle="Contact Us" title="Have Any Questions?" />

        <form
          className="mx-auto max-w-4xl space-y-5"
          onSubmit={async (e) => {
            e.preventDefault();
            const parsed = contactFormSchema.safeParse(formValues);
            if (!parsed.success) {
              const nextErrors = mapZodIssuesToErrors(parsed.error.issues);
              setErrors(nextErrors);
              setSubmitted(false);
              setSubmitError(null);
              return;
            }
            setErrors({});
            setSubmitError(null);
            setSubmitting(true);
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(parsed.data),
              });
              const data = (await res.json().catch(() => ({}))) as {
                error?: string;
                fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>>;
              };
              if (!res.ok) {
                if (data.fieldErrors) {
                  const serverErrors: ContactFormErrors = {};
                  for (const [key, messages] of Object.entries(data.fieldErrors) as Array<
                    [keyof ContactFormValues, string[] | undefined]
                  >) {
                    if (messages?.[0]) serverErrors[key] = messages[0];
                  }
                  setErrors(serverErrors);
                }
                setSubmitted(false);
                setSubmitError(data.error || "Failed to send your message.");
                return;
              }
              setFormValues({ name: "", email: "", phone: "", subject: "", message: "" });
              setSubmitted(true);
            } catch {
              setSubmitted(false);
              setSubmitError("Could not send your message. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
          noValidate
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formValues.name}
                onChange={(e) => setFieldValue("name", e.target.value)}
                placeholder="Your Name"
                className={fieldClass}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name ? (
                <p id="contact-name-error" className="mt-1 text-sm text-red-600">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formValues.email}
                onChange={(e) => setFieldValue("email", e.target.value)}
                placeholder="Your Email"
                className={fieldClass}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email ? (
                <p id="contact-email-error" className="mt-1 text-sm text-red-600">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-phone" className="sr-only">
                Your Phone
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={formValues.phone}
                onChange={(e) => setFieldValue("phone", e.target.value)}
                placeholder="Your Phone"
                className={fieldClass}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              />
              {errors.phone ? (
                <p id="contact-phone-error" className="mt-1 text-sm text-red-600">
                  {errors.phone}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-subject" className="sr-only">
                Your Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formValues.subject}
                onChange={(e) => setFieldValue("subject", e.target.value)}
                placeholder="Your Subject"
                className={fieldClass}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              />
              {errors.subject ? (
                <p id="contact-subject-error" className="mt-1 text-sm text-red-600">
                  {errors.subject}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Your Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={formValues.message}
              onChange={(e) => setFieldValue("message", e.target.value)}
              placeholder="Your Message"
              className={cn(fieldClass, "min-h-[160px] resize-y")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-1 text-sm text-red-600">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col items-start gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--tertiary-color))] px-10 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(232,79,120,0.28)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
              style={{ fontFamily: "var(--primary-font), sans-serif" }}
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
            {submitError ? (
              <p className="text-[15px] text-red-600 [font-family:var(--secondary-font),sans-serif]" role="alert">
                {submitError}
              </p>
            ) : null}
            {submitted ? (
              <p
                className="text-[15px] text-[#4a4a57] [font-family:var(--secondary-font),sans-serif]"
                role="status"
              >
                Thanks — we&apos;ll get back to you soon.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
