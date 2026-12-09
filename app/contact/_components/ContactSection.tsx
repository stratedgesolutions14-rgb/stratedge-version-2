"use client";

import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { contactFormSchema } from "@/lib/contactForm.schema";
import {
  EMPTY_CONTACT_FORM,
  getContactBlank,
  getFieldErrors,
  getToggledSubject,
  getTopicPicked,
} from "@/app/contact/_services/contactForm.service";
import type {
  ContactBlankName,
  ContactFieldName,
  ContactFormErrors,
} from "@/app/contact/_types/contact.types";
import type { ContactFormInput } from "@/types/contact.types";

const FIELD_COUNT = Object.keys(EMPTY_CONTACT_FORM).length;

type ContactSectionProps = {
  /** Our services, offered as one-tap subjects. */
  topics: string[];
};

/**
 * The contact form, written as a short letter with blanks to fill in. The
 * band along the top fills as the blanks do. Once the message is sent the
 * card turns over to show it went through; "Send another message" turns it back.
 */
export function ContactSection({ topics }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formValues, setFormValues] = useState<ContactFormInput>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const filled = Object.values(formValues).filter((value) => value.trim()).length;

  function setFieldValue(field: ContactFieldName, value: string) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactFormSchema.safeParse(formValues);
    if (!parsed.success) {
      setErrors(getFieldErrors(parsed.error.issues));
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
        fieldErrors?: Partial<Record<keyof ContactFormInput, string[]>>;
      };
      if (!res.ok) {
        if (data.fieldErrors) {
          const serverErrors: ContactFormErrors = {};
          for (const [key, messages] of Object.entries(data.fieldErrors) as Array<
            [keyof ContactFormInput, string[] | undefined]
          >) {
            if (messages?.[0]) serverErrors[key] = messages[0];
          }
          setErrors(serverErrors);
        }
        setSubmitError(data.error || "Failed to send your message.");
        return;
      }
      setFormValues(EMPTY_CONTACT_FORM);
      setSubmitted(true);
    } catch {
      setSubmitError("Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /** An inline blank in the letter. */
  const blank = (name: ContactBlankName) => {
    const field = getContactBlank(name);
    const id = `contact-${name}`;
    const shared = {
      id,
      name,
      value: formValues[name],
      placeholder: field.placeholder,
      className: "ct-blank__input",
      "data-filled": Boolean(formValues[name].trim()),
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${id}-error` : undefined,
    };
    return (
      <span className="ct-blank">
        <label htmlFor={id} className="sr-only">
          {field.label}
        </label>
        {field.multiline ? (
          // Wraps when long; still one line of text, so Enter does not add a new line.
          <textarea
            {...shared}
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.preventDefault();
            }}
            onChange={(e) => setFieldValue(name, e.target.value.replace(/\s*\n\s*/g, " "))}
          />
        ) : (
          <input
            {...shared}
            type={field.type ?? "text"}
            autoComplete={field.autoComplete}
            onChange={(e) => setFieldValue(name, e.target.value)}
          />
        )}
      </span>
    );
  };

  /** The errors for one line of the letter, under it. */
  const errorsFor = (names: ContactFieldName[]) => {
    const messages = names.filter((name) => errors[name]);
    if (!messages.length) return null;
    return (
      <p className="ct-letter__error">
        {messages.map((name) => (
          <span key={name} id={`contact-${name}-error`}>
            {errors[name]}
          </span>
        ))}
      </p>
    );
  };

  return (
    <section id="ct-form" className="ct-form" aria-labelledby="ct-form-title">
      <div className="ct-card" data-sent={submitted}>
        <div
          className="ct-card__face ct-card__front"
          inert={submitted}
          style={{ "--progress": filled / FIELD_COUNT } as CSSProperties}
        >
          <span className="ct-card__progress" aria-hidden="true" />
          <h2 id="ct-form-title" className="ct-card__title">
            Send us a message
          </h2>

          <form className="ct-letter" onSubmit={onSubmit} noValidate>
            <p className="ct-letter__line">
              Hi StratEdge, my name is {blank("name")}.
            </p>
            {errorsFor(["name"])}

            <p className="ct-letter__line">
              I&apos;d like to talk about {blank("subject")}.
            </p>
            <div className="ct-topics" role="group" aria-label="Pick one or more services">
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className="ct-topic"
                  aria-pressed={getTopicPicked(formValues.subject, topic)}
                  onClick={() => setFieldValue("subject", getToggledSubject(formValues.subject, topic))}
                >
                  {topic}
                </button>
              ))}
            </div>
            {errorsFor(["subject"])}

            <p className="ct-letter__line">
              You can reach me at {blank("email")} or {blank("phone")}.
            </p>
            {errorsFor(["email", "phone"])}

            <div className="ct-note">
              <label htmlFor="contact-message" className="ct-letter__line">
                A little more about it:
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formValues.message}
                placeholder="What you need, when you need it, anything we should know…"
                className="ct-note__paper"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                onChange={(e) => setFieldValue("message", e.target.value)}
              />
            </div>
            {errorsFor(["message"])}

            <div className="ct-letter__actions">
              <button type="submit" className="ct-send" disabled={submitting} data-busy={submitting}>
                <span>{submitting ? "Sending…" : "Send message"}</span>
                <Send aria-hidden="true" />
              </button>
              <span className="ct-letter__count">
                {filled} of {FIELD_COUNT} filled in
              </span>
              {submitError ? (
                <p className="ct-letter__error" role="alert">
                  {submitError}
                </p>
              ) : null}
            </div>
          </form>
        </div>

        <div className="ct-card__face ct-card__back" inert={!submitted} aria-hidden={!submitted}>
          <span className="ct-card__tick" aria-hidden="true">
            <Check />
          </span>
          <p className="ct-card__done" role="status">
            {submitted ? "Thanks — we'll get back to you soon." : ""}
          </p>
          <button type="button" className="ct-again" onClick={() => setSubmitted(false)}>
            Send another message
          </button>
        </div>
      </div>
    </section>
  );
}
