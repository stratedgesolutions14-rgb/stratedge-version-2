import { FaqSectionClient } from "@/app/(home)/_components/FaqSectionClient";
import { getSiteImage } from "@/services/siteImages.service";

export async function FaqSection() {
  const image = await getSiteImage("homeFaq");

  return <FaqSectionClient imageSrc={image.imageUrl} imageAlt={image.imageAlt} />;
}
