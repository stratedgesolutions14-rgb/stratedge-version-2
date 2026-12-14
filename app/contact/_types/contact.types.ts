import type { ContactFormInput } from "@/types/contact.types";

export type ContactHeroContent = {
  title: string;
  lead: string;
  email: string;
  lines: ContactCallLine[];
};

/** One number to ring. An office with several numbers gets one line each ("UAE 1", "UAE 2"). */
export type ContactCallLine = {
  name: string;
  city: string;
  tel: string;
  label: string;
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
