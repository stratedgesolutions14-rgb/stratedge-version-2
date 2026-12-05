import { LocationDetailView } from "@/app/locations/_components/LocationDetailView";
import { buildLocationMetadata, getLocationSlugs } from "@/app/locations/_services/locations.service";

type Props = { params: Promise<{ slug: string }> };

/** Only the locations in the snapshot exist; any other slug is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getLocationSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return buildLocationMetadata((await params).slug);
}

export default async function LocationSlugPage({ params }: Props) {
  return <LocationDetailView slug={(await params).slug} />;
}
