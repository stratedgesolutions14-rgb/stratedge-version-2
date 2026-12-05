import { notFound } from "next/navigation";
import { LocationInnerPage } from "@/components/sections/LocationInnerPage";
import { getLocationBySlug } from "@/app/locations/_services/locations.service";
import { parseLocationInnerContent } from "@/lib/locationInnerContent";

type Props = { slug: string };

export async function LocationDetailView({ slug }: Props) {
  const location = await getLocationBySlug(slug);
  if (!location) notFound();

  const content = parseLocationInnerContent(location.innerContent ?? "");
  return <LocationInnerPage locationName={location.name} content={content} />;
}
