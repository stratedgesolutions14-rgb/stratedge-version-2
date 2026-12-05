export type LocationNavItem = {
  name: string;
  slug: string;
  href: string;
  /** ISO string — used to pick the default redirect target on `/locations`. */
  createdAt: string;
};

export type PublicLocationPayload = {
  name: string;
  slug: string;
  innerContent: string;
};

export type LocationPageMeta = {
  pageTitle: string;
  metaDescription: string;
};

export type LocationDetail = PublicLocationPayload & LocationPageMeta;
