import type { Metadata } from "next";
import { getServicePageMeta, SERVICE_PAGE_META_DEFAULTS } from "@/app/services/_services/servicePageMeta.service";
import { getWebServiceNavItems } from "@/app/services/_services/webServices.service";
import { wdFaq, wdSeo } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import type { WebServiceNavItem } from "@/app/services/_types/webService.types";

export const WEB_DEVELOPMENT_PATH = "/services/web-development-company";
const PAGE_URL = `https://stratedgesolutions.in${WEB_DEVELOPMENT_PATH}`;

export async function buildWebDevelopmentMetadata(): Promise<Metadata> {
  // Use the admin-edited meta if someone changed it; otherwise the SEO copy from the content doc.
  const meta = await getServicePageMeta("web-development-company");
  const legacy = SERVICE_PAGE_META_DEFAULTS["web-development-company"];
  const title = meta.metaTitle && meta.metaTitle !== legacy.metaTitle ? meta.metaTitle : wdSeo.title;
  const description = meta.metaDescription && meta.metaDescription !== legacy.metaDescription ? meta.metaDescription : wdSeo.description;
  return {
    title: { absolute: title },
    description,
    keywords: wdSeo.keywords,
    alternates: { canonical: PAGE_URL },
    openGraph: { title, description, url: PAGE_URL, type: "website" },
  };
}

export function buildWebDevelopmentJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website Development",
      serviceType: ["Static Website Development", "Dynamic Website Development", "E-commerce Website Development"],
      provider: { "@type": "Organization", name: "StratEdge Solutions", url: "https://stratedgesolutions.in" },
      url: PAGE_URL,
      description: wdSeo.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: wdFaq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

/** Web development location pages, sorted by city name. */
export async function getWebOfferingLinks(): Promise<WebServiceNavItem[]> {
  const items = await getWebServiceNavItems("web-development-company");
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}
