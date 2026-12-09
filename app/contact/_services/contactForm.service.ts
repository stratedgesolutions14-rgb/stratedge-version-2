import type {
  ContactBlank,
  ContactBlankName,
  ContactFormErrors,
  ContactFieldName,
} from "@/app/contact/_types/contact.types";
import type { ContactFormInput } from "@/types/contact.types";

export const EMPTY_CONTACT_FORM: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const BLANKS: Record<ContactBlankName, ContactBlank> = {
  name: { label: "Your name", placeholder: "your name", autoComplete: "name" },
  subject: { label: "Subject", placeholder: "a website, SEO…", multiline: true },
  email: { label: "Your email", placeholder: "you@email.com", type: "email", autoComplete: "email" },
  phone: { label: "Your phone", placeholder: "your phone", type: "tel", autoComplete: "tel" },
};

/** The label and hint for one blank in the contact letter. */
export function getContactBlank(name: ContactBlankName): ContactBlank {
  return BLANKS[name];
}

/** The subject's parts: the picked services and anything typed, split on commas. */
function getSubjectParts(subject: string): string[] {
  return subject
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Whether a service is among those picked in the subject. */
export function getTopicPicked(subject: string, topic: string): boolean {
  return getSubjectParts(subject).includes(topic);
}

/**
 * The subject with a service added, or taken out if it was already picked.
 * Several can be picked; they are listed with commas, after anything typed.
 */
export function getToggledSubject(subject: string, topic: string): string {
  const parts = getSubjectParts(subject);
  const next = parts.includes(topic) ? parts.filter((part) => part !== topic) : [...parts, topic];
  return next.join(", ");
}

/** The first validation message for each field, from zod's issues. */
export function getFieldErrors(issues: { path: PropertyKey[]; message: string }[]): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in errors)) {
      errors[field as ContactFieldName] = issue.message;
    }
  }
  return errors;
}
