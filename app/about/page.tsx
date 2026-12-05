import { AboutCompanySection } from "@/components/sections/AboutCompanySection";
import { TestimonialsSection } from "@/app/about/_components/TestimonialsSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "About Us - StratEdge Solutions | Digital Marketing & SEO Experts",
  description:
    "Learn about StratEdge Solutions, our mission, and the expert team delivering measurable digital marketing, SEO, and web development results for businesses.",
};

export default function AboutPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="About"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "ABOUT" },
        ]}
      />
      <AboutCompanySection />
      <ClientsSection />
      <TestimonialsSection />
    </>
  );
}
