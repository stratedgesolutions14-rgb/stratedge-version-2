import type { ServiceItem } from "@/types/service.types";

/** Which icon a service's panel shows. */
export type ServiceIconKey = "web" | "seo" | "mobile" | "billing" | "erp" | "social" | "ads" | "video";

/** A panel on the hero's ring: the service, its icon and its accent colour. */
export type RingService = ServiceItem & {
  icon: ServiceIconKey;
  accent: string;
};

export type ServicesHeroContent = {
  title: string;
  lead: string;
  breadcrumbs: { label: string; href?: string }[];
  items: RingService[];
};
