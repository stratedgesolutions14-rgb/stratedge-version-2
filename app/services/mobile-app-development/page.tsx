import { ServiceLandingView } from "@/app/services/_components/ServiceLandingView";
import { serviceMetadataFor } from "@/app/services/_services/serviceMetadata.service";

export const generateMetadata = () => serviceMetadataFor("mobile");

export default function Page() {
  return <ServiceLandingView pageKey="mobile" />;
}
