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
};

export type HomeServiceIcon = "web" | "seo" | "app" | "billing" | "erp" | "social" | "ads" | "video";

export type HomeService = {
  title: string;
  text: string;
  href: string;
  icon: HomeServiceIcon;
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
  /** Services the device in the About section turns into, in order. */
  showcase: HomeLink[];
  /** What the device's three demo screens show. */
  demo: HomeAboutDemo;
  cta: HomeLink;
};

/** Text on the device's demo screens: a website, an app and a search page. */
export type HomeAboutDemo = {
  domain: string;
  siteLinks: string[];
  headline: string[];
  siteText: string;
  siteCta: string;
  appTitle: string;
  appSteps: string[];
  query: string;
  result: { title: string; text: string };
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

export type HomeFinalCta = {
  title: string;
  text: string;
  primary: HomeLink;
  secondary: HomeLink;
};
