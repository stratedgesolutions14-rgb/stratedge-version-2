import type { Metadata } from "next";
import webServicesData from "@/data/live/web-services.json";
import type { PublicWebServicePayload, WebServiceDetail, WebServiceNavItem } from "@/app/services/_types/webService.types";

const DEFAULT_SERVICE_PAGE_KEY = "web-development-company";

// Static snapshot of the live site's web-development location pages (data/live/web-services.json).
// The live site only has pages under "web-development-company".
const details: Record<string, WebServiceDetail> = webServicesData.details;

function findWebService(servicePageKey: string, slug: string): WebServiceDetail | null {
  if (servicePageKey !== DEFAULT_SERVICE_PAGE_KEY) return null;
  return details[slug] ?? null;
}

export async function getWebServiceNavItems(
  servicePageKey: string = DEFAULT_SERVICE_PAGE_KEY,
): Promise<WebServiceNavItem[]> {
  return servicePageKey === DEFAULT_SERVICE_PAGE_KEY ? webServicesData.webServices : [];
}

export async function getWebServiceBySlug(
  servicePageKey: string,
  slug: string,
): Promise<PublicWebServicePayload | null> {
  const ws = findWebService(servicePageKey, slug);
  return ws ? { name: ws.name, slug: ws.slug, innerContent: ws.innerContent } : null;
}

/** Title and description exactly as the live site shows them. */
export async function buildWebServiceMetadata(servicePageKey: string, slug: string): Promise<Metadata> {
  const ws = findWebService(servicePageKey, slug);
  if (!ws) return { title: "Not found | StratEdge Solutions" };
  return {
    title: { absolute: ws.pageTitle },
    ...(ws.metaDescription ? { description: ws.metaDescription } : {}),
  };
}
