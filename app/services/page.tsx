import type { Metadata } from "next";
import { ServicePageHero } from "@/components/sections/ServicePageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  
  title: "Our Services | StratEdge Solutions",
  description:
    "Explore website development, SEO, social media marketing, digital marketing & billing software services by StratEdge Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicePageHero
        title="Services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "SERVICES" },
        ]}
      />
      <ServicesSection
        className="bg-white py-10"
        subtitle="What We Provide"
        title="Our Services"
        showViewMore={false}
      />
    </>
  );
}
