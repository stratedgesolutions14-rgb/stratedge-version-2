import type { z } from "zod";
import type { contactFormSchema } from "@/lib/contactForm.schema";

export type ContactFormInput = z.infer<typeof contactFormSchema>;
