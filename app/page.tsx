import { HeroSection } from "@/app/(home)/_components/HeroSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutCompanySection } from "@/components/sections/AboutCompanySection";
import { WhyChooseSection } from "@/app/(home)/_components/WhyChooseSection";
import { FaqSection } from "@/app/(home)/_components/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <ServicesSection className="py-10 bg-white" />
      <AboutCompanySection primaryCtaHref="/about" primaryCtaLabel="View More About Us" sectionClassName="bg-[var(--clients-section-bg)]" />
      <WhyChooseSection />
      <FaqSection />
    </>
  );
}
