import { ClientCarousel } from "@/app/(home)/_components/ClientCarousel";
import { ClosingCta } from "@/app/(home)/_components/ClosingCta";
import { EdgeHero } from "@/app/(home)/_components/EdgeHero";
import { RevealObserver } from "@/app/(home)/_components/RevealObserver";
import { ServiceShowcase } from "@/app/(home)/_components/ServiceShowcase";
import {
  getClientShowcase,
  getClosingCta,
  getHeroSlides,
  getHomeIntro,
  getServiceLanes,
} from "@/app/(home)/_services/home.service";
import "@/app/(home)/_styles/tokens.css";
import "@/app/(home)/_styles/home.css";
import "@/app/(home)/_styles/edge-hero.css";
import "@/app/(home)/_styles/services.css";
import "@/app/(home)/_styles/clients.css";
import "@/app/(home)/_styles/closing.css";

export default async function HomePage() {
  const [slides, lanes, clients] = await Promise.all([
    getHeroSlides(),
    getServiceLanes(),
    getClientShowcase(),
  ]);

  return (
    <div className="home">
      <EdgeHero intro={getHomeIntro()} slides={slides} />
      <ServiceShowcase lanes={lanes} />
      <ClientCarousel clients={clients} />
      <ClosingCta content={getClosingCta()} />
      <RevealObserver />
    </div>
  );
}
