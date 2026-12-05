import { ServiceLanding } from "@/app/services/_components/ServiceLanding";
import { serviceUrl } from "@/app/services/_services/serviceMetadata.service";
import { servicePages } from "@/services/servicePages.service";
import type { ServicePageKey } from "@/types/servicePage.types";

export function ServiceLandingView({ pageKey }: { pageKey: ServicePageKey }) {
  const content = servicePages[pageKey];
  return <ServiceLanding c={content} url={serviceUrl(content)} />;
}
