import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { wdServices } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SectionHead } from "@/app/services/web-development-company/_components/SectionHead";
import { TypesShowcase } from "@/app/services/web-development-company/_components/TypesShowcase";

const CONTACT = "/contact";

export function WdServicesSection() {
  return (
    <>
      <section className="wd-services" id="services">
        <div className="wd-wrap">
          <SectionHead eyebrow={wdServices.eyebrow} title={wdServices.h2} intro={wdServices.intro} light />
        </div>
      </section>
      <TypesShowcase items={wdServices.items} />
      <div className="wd-services__after">
        <Link href={CONTACT} className="wd-link-cta" data-magnet data-reveal>
          {wdServices.cta} <ArrowUpRight aria-hidden />
        </Link>
      </div>
    </>
  );
}
