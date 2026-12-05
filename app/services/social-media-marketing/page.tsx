import { ServiceLandingView } from "@/app/services/_components/ServiceLandingView";
import { serviceMetadataFor } from "@/app/services/_services/serviceMetadata.service";

export const generateMetadata = () => serviceMetadataFor("social");

export default function Page() {
  return <ServiceLandingView pageKey="social" />;
}
