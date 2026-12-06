import type { ServiceItem } from "@/types/service.types";

/** The two business areas the home page is built around. */
export type ServiceLaneId = "software" | "marketing";

export type HomeLink = {
  label: string;
  href: string;
};

/** The small animated picture drawn for each service in the services showcase. */
export type ServiceSceneKind = "web" | "app" | "billing" | "erp" | "seo" | "social" | "ads" | "video";

/** A sample bill, as the billing software would print it. */
export type InvoiceDemo = {
  lines: { item: string; qty: number; amount: string }[];
  subtotal: string;
  tax: { label: string; amount: string };
  total: string;
};

export type ServiceScene = {
  kind: ServiceSceneKind;
  /** Pictures the scene shows, in the order it uses them; may be empty. */
  images: string[];
  /** web: names of the portfolio sites shown, in the same order as `images`. */
  siteNames?: string[];
  /** seo, ads: StratEdge's own search listing. */
  listing?: SearchListing;
  /** ads: the ad's extra links. */
  extensions?: string[];
  /** app: the services listed in the sample app. */
  appItems?: { title: string; iconSrc: string }[];
  /** billing: the sample bill. */
  invoice?: InvoiceDemo;
};

export type ServiceShowcaseItem = ServiceItem & {
  linkLabel: string;
  scene: ServiceScene;
};

export type ServiceLane = {
  id: ServiceLaneId;
  title: string;
  summary: string;
  cta: HomeLink;
  services: ServiceShowcaseItem[];
};

/** One side of a hero slide: the word that completes the headline, a line of detail and a link. */
export type EdgeSideCopy = {
  word: string;
  text: string;
  link: HomeLink;
};

/** A search result as Google shows it: StratEdge's real page title and description. */
export type SearchListing = {
  site: string;
  logoSrc: string;
  crumb: string;
  title: string;
  description: string;
  sitelinks: string[];
};

/**
 * What the marketing frame shows for a slide. Each kind is drawn as a page
 * the campaign would live on: search results, an ad, a profile, a video.
 */
export type MarketingShowcase = { caption: string; address: string } & (
  | { kind: "search"; query: string; listing: SearchListing }
  | { kind: "ads"; query: string; listing: SearchListing; extensions: string[] }
  | { kind: "social"; handle: string; name: string; bio: string; logoSrc: string; posts: string[] }
  | {
      kind: "video";
      title: string;
      channel: string;
      logoSrc: string;
      imageSrc: string;
      upNext: string[];
    }
);

/** A hero slide pairs one software service with one marketing service. */
export type HeroSlide = {
  id: string;
  /** Short name for the controls and screen readers, e.g. "Websites and SEO". */
  label: string;
  software: EdgeSideCopy & {
    /** A real site we built, shown in the frame hidden under the marketing side. */
    showcase: { name: string; imageSrc: string; address: string };
  };
  marketing: EdgeSideCopy & {
    /** The marketing frame hidden under the software side. */
    showcase: MarketingShowcase;
  };
};

export type ClientShowcaseItem = {
  name: string;
  logoSrc: string;
  /** The client's live website, when StratEdge built it (from the portfolio). */
  url?: string;
};

export type HomeImage = {
  src: string;
  alt: string;
};

export type HomeIntro = {
  /** The page's h1, read by screen readers; the two halves of the hero say it visually. */
  title: string;
  softwareLead: string;
  marketingLead: string;
  /** Secondary link on each side, to that area's column in the services section. */
  softwareAll: HomeLink;
  marketingAll: HomeLink;
  /** Full-bleed photos behind each half. Decorative, so their alt text is empty. */
  softwarePhoto: HomeImage;
  marketingPhoto: HomeImage;
};

export type ClosingCta = {
  title: string;
  text: string;
  primary: HomeLink;
  secondary: HomeLink;
  /** Requests the keyboard types out, one per service. Letters and spaces only. */
  prompts: string[];
};
