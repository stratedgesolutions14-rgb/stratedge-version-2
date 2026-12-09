import { services } from "@/services/serviceItems.service";
import type { ServiceIconKey, ServicesHeroContent } from "@/app/services/_types/servicesHero.types";

/** Each service's icon, by its page. */
const ICONS: Record<string, ServiceIconKey> = {
  "/services/web-development-company": "web",
  "/services/seo-services": "seo",
  "/services/mobile-app-development": "mobile",
  "/services/billing-software": "billing",
  "/services/erp-software": "erp",
  "/services/social-media-marketing": "social",
  "/services/google-meta-ads": "ads",
  "/services/video-editing": "video",
};

const ACCENTS = ["#fb315c", "#38d6ff", "#c78cfa", "#ffc857", "#7ef0a6", "#ff7a3d", "#ff5fa2", "#8f9bff"];

/**
 * The services page hero: its words (from the live page and its description)
 * and every service as a panel on the ring, each with its icon and accent.
 */
export function getServicesHeroContent(): ServicesHeroContent {
  return {
    title: "Services",
    lead: "Explore website development, SEO, social media marketing, digital marketing & billing software services by StratEdge Solutions.",
    breadcrumbs: [{ label: "Home", href: "/" }, { label: "Services" }],
    items: services.map((service, i) => ({
      ...service,
      icon: ICONS[service.href] ?? "web",
      accent: ACCENTS[i % ACCENTS.length],
    })),
  };
}
