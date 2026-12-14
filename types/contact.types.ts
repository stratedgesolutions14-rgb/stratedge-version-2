import type { z } from "zod";
import type { contactFormSchema } from "@/lib/contactForm.schema";

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export type Phone = {
  /** For tel: links, digits only with the country code. */
  tel: string;
  /** As shown to people. */
  label: string;
};

/** An office and its phone numbers, main number first. */
export type Office = {
  city: string;
  phones: Phone[];
};
