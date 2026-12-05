import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/app/privacy-policy/_components/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy - StratEdge Solutions",
  description:
    "Read the StratEdge Solutions Privacy Policy to understand how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <PrivacyPolicyContent />
    </>
  );
}
