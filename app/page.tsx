import { AboutSection } from "@/app/(home)/_components/AboutSection";
import { ButterflyLayer } from "@/app/(home)/_components/ButterflyLayer";
import { AdvantageSection } from "@/app/(home)/_components/AdvantageSection";
import { ClientsSection } from "@/app/(home)/_components/ClientsSection";
import { FaqSection } from "@/app/(home)/_components/FaqSection";
import { FinalCta } from "@/app/(home)/_components/FinalCta";
import { HomeHero } from "@/app/(home)/_components/HomeHero";
import { ProcessSection } from "@/app/(home)/_components/ProcessSection";
import { RevealObserver } from "@/app/(home)/_components/RevealObserver";
import { ServicesSection } from "@/app/(home)/_components/ServicesSection";
import {
  getHomeAbout,
  getHomeAdvantage,
  getHomeClients,
  getHomeFaq,
  getHomeFaqJsonLd,
  getHomeFinalCta,
  getHomeHero,
  getHomeMetadata,
  getHomeProcess,
  getHomeServices,
} from "@/app/(home)/_services/home.service";
import "@/app/(home)/_styles/tokens.css";
import "@/app/(home)/_styles/home.css";
import "@/app/(home)/_styles/hero.css";
import "@/app/(home)/_styles/sections.css";

export const metadata = getHomeMetadata();

export default async function HomePage() {
  const clients = await getHomeClients();

  return (
    <div className="home">
      <HomeHero content={getHomeHero()} />
      <ClientsSection content={clients} />
      <ServicesSection content={getHomeServices()} />
      <AboutSection content={getHomeAbout()} />
      <AdvantageSection content={getHomeAdvantage()} />
      <ProcessSection content={getHomeProcess()} />
      <FaqSection content={getHomeFaq()} jsonLd={getHomeFaqJsonLd()} />
      <FinalCta content={getHomeFinalCta()} />
      <RevealObserver />
      <ButterflyLayer />
    </div>
  );
}
