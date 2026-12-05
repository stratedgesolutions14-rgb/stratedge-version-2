import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import type { Metadata } from "next";
import { TermsOfServiceContent } from "@/app/terms-of-service/_components/TermsOfServiceContent";

export const metadata: Metadata = {
  title: "Terms of Service - StratEdge Solutions",
  description:
    "Review the StratEdge Solutions Terms of Service to understand the rules and guidelines governing use of our website and services.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Terms of Service"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
      />
      <TermsOfServiceContent />
    </>
  );
}
