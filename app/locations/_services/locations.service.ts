import type { Metadata } from "next";
import locationsData from "@/data/live/locations.json";
import type { LocationDetail, LocationNavItem, PublicLocationPayload } from "@/app/locations/_types/location.types";

// Static snapshot of the live site's location pages (data/live/locations.json).
const details: Record<string, LocationDetail> = locationsData.details;

export async function getLocationNavItems(): Promise<LocationNavItem[]> {
  return locationsData.locations;
}

export async function getLocationSlugs(): Promise<string[]> {
  return locationsData.locations.map((l) => l.slug);
}

export async function getLocationBySlug(slug: string): Promise<PublicLocationPayload | null> {
  const loc = details[slug];
  return loc ? { name: loc.name, slug: loc.slug, innerContent: loc.innerContent } : null;
}

/** Title and description exactly as the live site shows them. */
export async function buildLocationMetadata(slug: string): Promise<Metadata> {
  const loc = details[slug];
  if (!loc) return { title: "Location Not Found | StratEdge Solutions" };
  return {
    title: { absolute: loc.pageTitle },
    alternates: { canonical: `/${slug}/` },
    ...(loc.metaDescription ? { description: loc.metaDescription } : {}),
  };
}
