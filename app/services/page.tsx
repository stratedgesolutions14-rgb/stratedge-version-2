import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ServicesHero } from "@/app/services/_components/ServicesHero";
import { getServicesHeroContent } from "@/app/services/_services/servicesHero.service";

export const metadata: Metadata = {
  
  title: "Our Services | StratEdge Solutions",
  description:
    "Explore website development, SEO, social media marketing, digital marketing & billing software services by StratEdge Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero content={getServicesHeroContent()} />
      <ServicesSection
        className="bg-white py-10"
        subtitle="What We Provide"
        title="Our Services"
        showViewMore={false}
      />
    </>
  );
}
