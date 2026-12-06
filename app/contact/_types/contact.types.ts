import type { ContactFormInput, Office } from "@/types/contact.types";

export type DialOffice = Office & {
  /** The number as dialled within its country: the label without its country code. */
  dialDigits: string;
};

export type ContactHeroContent = {
  title: string;
  lead: string;
  email: string;
  offices: DialOffice[];
  /** SVG path of the coiled cord the dial hangs from (viewBox 0 0 40 CORD_HEIGHT). */
  cordPath: string;
  cordHeight: number;
};

export type ContactFieldName = keyof ContactFormInput;
export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;
export type ContactBlankName = Exclude<ContactFieldName, "message">;

/** How a blank in the letter is described to assistive tech and hinted at on screen. */
export type ContactBlank = {
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
};
