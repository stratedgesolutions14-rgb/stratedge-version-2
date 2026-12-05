import { wdProcess } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SectionHead } from "@/app/services/web-development-company/_components/SectionHead";
import { ProcessPrism } from "@/app/services/web-development-company/_components/ProcessPrism";

export function WdProcessSection() {
  return (
    <section className="wd-process">
      <div className="wd-wrap">
        <SectionHead eyebrow={wdProcess.eyebrow} title={wdProcess.h2} intro={wdProcess.intro} />
      </div>
      <ProcessPrism steps={wdProcess.steps} />
    </section>
  );
}
