import type { Metadata } from "next";
import { servicePages } from "@/services/servicePages.service";
import type { ServicePageContent, ServicePageKey } from "@/types/servicePage.types";
import { getServicePageMeta, SERVICE_PAGE_META_DEFAULTS } from "@/app/services/_services/servicePageMeta.service";

/** Old auto-generated values from the live site's database; treated as "not edited", so the defaults win. */
const LEGACY = new Set([
  "SEO Services | StratEdge",
  "Billing Software | StratEdge",
  "Result-driven SEO services that improve search visibility, organic traffic, rankings, and long-term business growth.",
  "Custom billing software solutions for invoices, payments, sales tracking, inventory, tax management, and business automation.",
]);

export const serviceUrl = (c: ServicePageContent) => `https://stratedgesolutions.in/services/${c.slug}`;

export async function serviceMetadata(c: ServicePageContent): Promise<Metadata> {
  const meta = await getServicePageMeta(c.slug);
  const def = SERVICE_PAGE_META_DEFAULTS[c.slug];
  const title = meta.metaTitle && !LEGACY.has(meta.metaTitle) ? meta.metaTitle : def.metaTitle;
  const description = meta.metaDescription && !LEGACY.has(meta.metaDescription) ? meta.metaDescription : def.metaDescription;
  const url = serviceUrl(c);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description, url, type: "website", siteName: "StratEdge Solutions", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Metadata for the service landing page with this key. */
export function serviceMetadataFor(key: ServicePageKey): Promise<Metadata> {
  return serviceMetadata(servicePages[key]);
}
