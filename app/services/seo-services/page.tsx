import { ServiceLandingView } from "@/app/services/_components/ServiceLandingView";
import { serviceMetadataFor } from "@/app/services/_services/serviceMetadata.service";

export const generateMetadata = () => serviceMetadataFor("seo");

export default function Page() {
  return <ServiceLandingView pageKey="seo" />;
}
