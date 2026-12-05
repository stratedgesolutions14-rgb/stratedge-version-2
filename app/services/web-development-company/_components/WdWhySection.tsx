import { wdWhy } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SectionHead } from "@/app/services/web-development-company/_components/SectionHead";
import { WhyStack } from "@/app/services/web-development-company/_components/WhyStack";

export function WdWhySection() {
  return (
    <section className="wd-why">
      <div className="wd-why__beams" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="wd-wrap">
        <SectionHead eyebrow={wdWhy.eyebrow} title={wdWhy.h2} intro={wdWhy.intro} light />
        <WhyStack items={wdWhy.items} />
      </div>
    </section>
  );
}
