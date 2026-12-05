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

export type CrewMember = {
  /** Leave empty until the member is announced — the UI shows a "revealing soon" placeholder. */
  name: string;
  role: string;
  /** Path under /public, e.g. "/images/about/team/jane.png". Leave empty for the placeholder avatar. */
  image: string;
};
