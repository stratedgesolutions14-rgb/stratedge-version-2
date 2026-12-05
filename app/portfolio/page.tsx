import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import { PortfolioListSection } from "@/app/portfolio/_components/PortfolioListSection";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Our Portfolio - Successful Projects | StratEdge Solutions",
  description:
    "View StratEdge Solutions portfolio showcasing successful SEO, digital marketing, and web development projects across various industries.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Portfolio"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PORTFOLIO" },
        ]}
      />
      <PortfolioListSection />
    </>
  );
}

