import { wdTech } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SectionHead } from "@/app/services/web-development-company/_components/SectionHead";
import { TechGlobe } from "@/app/services/web-development-company/_components/TechGlobe";

export function WdTechSection() {
  return (
    <section className="wd-tech">
      <div className="wd-tech__orbs" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="wd-wrap wd-tech__inner">
        <SectionHead eyebrow={wdTech.eyebrow} title={wdTech.h2} intro={wdTech.intro} light center={false} />
        <TechGlobe groups={wdTech.groups} />
      </div>
    </section>
  );
}
