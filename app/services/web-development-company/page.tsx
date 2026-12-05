import { buildWebDevelopmentMetadata } from "@/app/services/web-development-company/_services/webDevelopmentSeo.service";
import { WdJsonLd } from "@/app/services/web-development-company/_components/WdJsonLd";
import { WdMotion } from "@/app/services/web-development-company/_components/WdMotion";
import { WdHeroSection } from "@/app/services/web-development-company/_components/WdHeroSection";
import { Kinetic } from "@/app/services/web-development-company/_components/Kinetic";
import { WdServicesSection } from "@/app/services/web-development-company/_components/WdServicesSection";
import { WdWhySection } from "@/app/services/web-development-company/_components/WdWhySection";
import { WdProcessSection } from "@/app/services/web-development-company/_components/WdProcessSection";
import { WdTechSection } from "@/app/services/web-development-company/_components/WdTechSection";
import { WdFaqSection } from "@/app/services/web-development-company/_components/WdFaqSection";
import { WdFinalSection } from "@/app/services/web-development-company/_components/WdFinalSection";
import { WdLocationsSection } from "@/app/services/web-development-company/_components/WdLocationsSection";
import "@/app/services/web-development-company/_styles/web-dev.css";

export const generateMetadata = buildWebDevelopmentMetadata;

export default function WebDevelopmentPage() {
  return (
    <main className="wd-page">
      <WdJsonLd />
      <WdMotion />
      <div className="wd-progress" aria-hidden="true" />
      <WdHeroSection />
      <Kinetic words={["Static", "Dynamic", "E-commerce"]} />
      <WdServicesSection />
      <WdWhySection />
      <Kinetic words={["Fast", "Secure", "Scalable", "SEO-ready"]} tone="light" />
      <WdProcessSection />
      <WdTechSection />
      <WdFaqSection />
      <WdFinalSection />
      <WdLocationsSection />
    </main>
  );
}
