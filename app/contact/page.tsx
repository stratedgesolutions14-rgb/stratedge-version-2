import type { Metadata } from "next";
import { ContactSection } from "@/app/contact/_components/ContactSection";
import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";

export const metadata: Metadata = {
  title: "Contact Us - Get a Free Consultation | StratEdge Solutions",
  description:
    "Get in touch with StratEdge Solutions. Contact our SEO and digital marketing experts today to start growing your business online. Free consultation available.",
};

export default function ContactPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Contact"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "CONTACT" },
        ]}
      />
      <ContactSection />
    </>
  );
}
