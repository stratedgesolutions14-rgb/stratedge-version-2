import { HeroSectionClient } from "@/app/(home)/_components/HeroSectionClient";
import { getSiteImage } from "@/services/siteImages.service";

/** Loads the banner on the server so the image starts downloading with the first HTML. */
export async function HeroSection() {
  const image = await getSiteImage("homeHeroBanner");
  return <HeroSectionClient image={image} />;
}
