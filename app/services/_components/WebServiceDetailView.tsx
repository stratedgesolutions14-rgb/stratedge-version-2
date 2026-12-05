import { notFound } from "next/navigation";
import { LocationInnerPage } from "@/components/sections/LocationInnerPage";
import { getWebServiceBySlug } from "@/app/services/_services/webServices.service";
import { parseLocationInnerContent } from "@/lib/locationInnerContent";

const SERVICE_PAGE_KEY = "web-development-company";

type Props = { slug: string };

export async function WebServiceDetailView({ slug }: Props) {
  const webService = await getWebServiceBySlug(SERVICE_PAGE_KEY, slug);
  if (!webService) notFound();

  const content = parseLocationInnerContent(webService.innerContent ?? "");
  return (
    <LocationInnerPage
      locationName={webService.name}
      serviceHero
      heroTitle={`Web Development Company in ${webService.name}`}
      content={content}
      hideIndustriesFooter
      showCompactBenefitsStrip
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Web Development", href: "/services/web-development-company" },
        { label: webService.name.toUpperCase() },
      ]}
    />
  );
}
