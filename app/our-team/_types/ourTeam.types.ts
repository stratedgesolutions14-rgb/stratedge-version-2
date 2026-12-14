export type Founder = {
  first: string;
  last: string;
  role: string;
  image: string;
  blurb: string;
  tags: string[];
  /** Shown as a mail link below the founder's card. Leave empty to hide. */
  email?: string;
};
