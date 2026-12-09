import type { ContactFormInput, Office } from "@/types/contact.types";

export type ContactHeroContent = {
  title: string;
  lead: string;
  email: string;
  offices: Office[];
};

/** SVG paths of the coiled cord: the strands facing us and the ones behind. */
export type CordPaths = {
  front: string;
  back: string;
};

/** A point in the phone drawing (HangingPhone's 300 × 560 viewBox). */
export type CordPoint = [number, number];

export type ContactFieldName = keyof ContactFormInput;
export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;
export type ContactBlankName = Exclude<ContactFieldName, "message">;

/** How a blank in the letter is described to assistive tech and hinted at on screen. */
export type ContactBlank = {
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  /** Wraps onto more lines when long, instead of running off the card. */
  multiline?: boolean;
};
