import { AboutCompanySectionClient } from "@/components/sections/AboutCompanySectionClient";
import { getSiteImage } from "@/services/siteImages.service";

type AboutCompanySectionProps = {
  primaryCtaHref?: string;
  primaryCtaLabel?: string;
  sectionClassName?: string;
};

export async function AboutCompanySection({
  primaryCtaHref = "/services",
  primaryCtaLabel = "Explore Our Services",
  sectionClassName,
}: AboutCompanySectionProps) {
  const image = await getSiteImage("aboutCompany");

  return (
    <AboutCompanySectionClient
      imageSrc={image.imageUrl}
      imageAlt={image.imageAlt}
      primaryCtaHref={primaryCtaHref}
      primaryCtaLabel={primaryCtaLabel}
      sectionClassName={sectionClassName}
    />
  );
}
