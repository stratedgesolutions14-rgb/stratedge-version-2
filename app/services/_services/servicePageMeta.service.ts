import serviceMetaData from "@/data/live/service-page-meta.json";
import type { ServicePageMetaSlug, ServicePageMetaEntry } from "@/app/services/_types/servicePageMeta.types";

/**
 * The original built-in titles and descriptions of each service page. The live site
 * replaced some of them; the snapshot holds what it shows now.
 */
export const SERVICE_PAGE_META_DEFAULTS: Record<ServicePageMetaSlug, ServicePageMetaEntry> = {
  "web-development-company": {
    metaTitle: "Web Services | StratEdge",
    metaDescription:
      "End-to-end web services for modern business growth, from strategy and UI to development, SEO readiness, and long-term support.",
  },
  "seo-services": {
    metaTitle: "Search Engine Optimization Services | StratEdge Solutions",
    metaDescription:
      "Improve your website's search visibility, organic traffic, and online presence with complete Search Engine Optimization Services from StratEdge Solutions.",
  },
  "billing-software": {
    metaTitle: "Billing Software for Businesses | StratEdge Solutions",
    metaDescription:
      "Simplify your daily billing operations with Billing Software from StratEdge Solutions. Invoice generation, GST billing, payment tracking, and reports.",
  },
  "social-media-marketing": {
    metaTitle: "Social Media Marketing Services | StratEdge Solutions",
    metaDescription:
      "Build your brand presence, reach potential customers, and drive business growth with Social Media Marketing Services from StratEdge Solutions.",
  },
  "google-meta-ads": {
    metaTitle: "Google Ads & Meta Ads Services | StratEdge Solutions",
    metaDescription:
      "Reach potential customers, generate qualified enquiries, and increase sales with Google Ads and Meta Ads Services from StratEdge Solutions.",
  },
  "mobile-app-development": {
    metaTitle: "Mobile App Development Services | StratEdge Solutions",
    metaDescription:
      "Build powerful, user-friendly mobile applications with Mobile App Development Services from StratEdge Solutions. Android, iOS, cross-platform, and custom apps.",
  },
  "video-editing": {
    metaTitle: "Professional Video Editing Services | StratEdge Solutions",
    metaDescription:
      "Turn your raw footage into engaging, professional videos with Video Editing Services from StratEdge Solutions.",
  },
  "erp-software": {
    metaTitle: "ERP Software for Businesses | StratEdge Solutions",
    metaDescription:
      "Manage your entire business through one connected system with ERP Software from StratEdge Solutions.",
  },
};

const liveMeta: Partial<Record<string, ServicePageMetaEntry>> = serviceMetaData;

/**
 * Title and description for a service page, as the live site shows them
 * (snapshot in data/live/service-page-meta.json). Falls back to the defaults above.
 */
export async function getServicePageMeta(slug: ServicePageMetaSlug): Promise<ServicePageMetaEntry> {
  return liveMeta[slug] ?? SERVICE_PAGE_META_DEFAULTS[slug];
}
