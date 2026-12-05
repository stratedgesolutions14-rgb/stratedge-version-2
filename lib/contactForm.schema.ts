import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number."),
  subject: z.string().trim().min(1, "Please enter a subject."),
  message: z.string().trim().min(10, "Message should be at least 10 characters."),
});

