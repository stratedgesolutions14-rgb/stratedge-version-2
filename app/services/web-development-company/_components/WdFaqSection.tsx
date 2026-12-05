import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { wdFaq } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SectionHead } from "@/app/services/web-development-company/_components/SectionHead";
import { WdFaq } from "@/app/services/web-development-company/_components/WdFaq";

const CONTACT = "/contact";

export function WdFaqSection() {
  return (
    <section className="wd-faq">
      <div className="wd-faq__ghost" data-velo aria-hidden="true">
        Questions · Answers · Questions · Answers ·
      </div>
      <div className="wd-wrap wd-faq__inner">
        <div className="wd-faq__side">
          <SectionHead eyebrow={wdFaq.eyebrow} title={wdFaq.h2} intro={wdFaq.intro} center={false} />
          <div data-reveal>
            <Link href={CONTACT} className="wd-btn wd-btn--primary" data-magnet>
              {wdFaq.cta} <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>
        <WdFaq items={wdFaq.items} />
      </div>
    </section>
  );
}
