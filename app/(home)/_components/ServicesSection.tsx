import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/app/(home)/_components/SectionHead";
import { ServiceShowcase } from "@/app/(home)/_components/ServiceShowcase";
import type { HomeServices } from "@/app/(home)/_types/home.types";

export function ServicesSection({ content }: { content: HomeServices }) {
  return (
    <section id="services" className="services home-light" aria-labelledby="services-title">
      <div className="home-container">
        <SectionHead
          id="services-title"
          label={content.label}
          title={content.title}
          text={content.text}
          layout="split"
        />
        <ServiceShowcase
          services={content.services}
          more={
            <div className="services__more" data-reveal>
              <Link href={content.cta.href} className="home-btn home-btn--primary">
                {content.cta.label}
                <ArrowRight aria-hidden="true" className="home-btn__icon" />
              </Link>
            </div>
          }
        />
      </div>
    </section>
  );
}
