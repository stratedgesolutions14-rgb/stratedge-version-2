import { WebServiceDetailView } from "@/app/services/_components/WebServiceDetailView";
import { buildWebServiceMetadata, getWebServiceNavItems } from "@/app/services/_services/webServices.service";

type Props = { params: Promise<{ slug: string }> };

const SERVICE_PAGE_KEY = "web-development-company";

/** Only the pages in the snapshot exist; any other slug is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getWebServiceNavItems(SERVICE_PAGE_KEY)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return buildWebServiceMetadata(SERVICE_PAGE_KEY, (await params).slug);
}

export default async function WebDevelopmentOfferingPage({ params }: Props) {
  return <WebServiceDetailView slug={(await params).slug} />;
}
