import type { HeroVisualKind } from "@/types/servicePage.types";

export type HomeLink = {
  label: string;
  href: string;
};

/** The small label, heading and lead paragraph that open most sections. */
export type SectionIntro = {
  label: string;
  title: string;
  text: string;
};

export type HomeHero = {
  /** Shown as separate words, e.g. ["Technology", "Digital", "Innovation"]. */
  labels: string[];
  /** The page's only h1, set on two lines. */
  titleLines: [string, string];
  paragraphs: string[];
  primary: HomeLink;
  secondary: HomeLink;
  /** The services the hero's panel builds, one after another, in this order. */
  builds: { title: string; icon: HomeServiceIcon }[];
};

export type HomeServiceIcon = "web" | "seo" | "app" | "billing" | "erp" | "social" | "ads" | "video";

export type HomeService = {
  title: string;
  text: string;
  href: string;
  icon: HomeServiceIcon;
  /** The service page's hero scene and the three check chips around it. */
  visual: { kind: HeroVisualKind; chips: string[] };
};

export type HomeServices = SectionIntro & {
  services: HomeService[];
  cta: HomeLink;
};

export type ClientLogo = {
  name: string;
  logoSrc: string;
};

export type HomeClients = {
  title: string;
  text: string;
  logos: ClientLogo[];
};

export type HomeAbout = {
  label: string;
  title: string;
  paragraphs: string[];
  /** The three strengths the second paragraph names, drawn as the particle morph's shapes. */
  pillars: string[];
  cta: HomeLink;
};

export type AdvantageIcon = "strategy" | "integrated" | "tailored" | "quality" | "future";

export type AdvantagePoint = {
  title: string;
  text: string;
  icon: AdvantageIcon;
};

export type HomeAdvantage = SectionIntro & {
  points: AdvantagePoint[];
};

export type ProcessStep = {
  title: string;
  text: string;
};

export type HomeProcess = SectionIntro & {
  steps: ProcessStep[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type HomeFaq = {
  label: string;
  title: string;
  items: FaqItem[];
};

/** A point on the route to the milestone, in the route's SVG units. */
export type JourneyPoint = {
  x: number;
  y: number;
};

export type HomeFinalCta = {
  title: string;
  /** The process steps, as the stops on the route to the milestone. */
  journey: ProcessStep[];
  /** The route's last stop: the milestone itself. */
  goal: string;
  text: string;
  primary: HomeLink;
  secondary: HomeLink;
};
