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
  subject: { label: "Subject", placeholder: "a website, SEO…" },
  email: { label: "Your email", placeholder: "you@email.com", type: "email", autoComplete: "email" },
  phone: { label: "Your phone", placeholder: "your phone", type: "tel", autoComplete: "tel" },
};

/** The label and hint for one blank in the contact letter. */
export function getContactBlank(name: ContactBlankName): ContactBlank {
  return BLANKS[name];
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
