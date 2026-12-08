export type SceneKind = "seo" | "social" | "ads" | "mobile" | "video" | "billing" | "erp";

/** Every scene ServiceHeroVisual can draw: the service pages' kinds plus the website one. */
export type HeroVisualKind = SceneKind | "web";

export type Item = { title: string; body: string };

export type Faq = { q: string; a: string };

export type ServicePageContent = {
  slug: "seo-services" | "social-media-marketing" | "google-meta-ads" | "mobile-app-development" | "video-editing" | "billing-software" | "erp-software";
  kind: SceneKind;
  /** short name used in breadcrumbs and cards */
  name: string;
  hero: { title: string; lead: string[]; cta: string };
  intro: { title: string; paragraphs: string[] };
  services: { title: string; items: Item[] };
  benefits: { title: string; items: Item[] };
  process: { title: string; steps: Item[]; flow: string[] };
  /** platform breakdown (social media / ads) */
  platforms?: { title: string; groups: { label?: string; items: Item[] }[] };
  industries: { title: string; subtitle: string; items: Item[] };
  pricing?: { title: string; intro: string; items: Item[] };
  why: { title: string; items: Item[] };
  final: { title: string; paragraphs: string[]; cta: string };
  faq: { title: string; items: Faq[] };
};

/** Key of a service landing page in `servicePages`. */
export type ServicePageKey = "seo" | "social" | "ads" | "mobile" | "video" | "billing" | "erp";
