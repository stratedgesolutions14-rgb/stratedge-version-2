import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { wdFinal } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { SiteWall } from "@/app/services/web-development-company/_components/SiteWall";

const CONTACT = "/contact";

export function WdFinalSection() {
  return (
    <section className="wd-final" data-zoom>
      <div className="wd-final__sticky">
        <div className="wd-final__card">
          <div className="wd-final__copy">
            <h2 className="wd-h2 font-heading">{wdFinal.h2}</h2>
            <p>{wdFinal.description}</p>
            <div className="wd-hero__ctas">
              <Link href={CONTACT} className="wd-btn wd-btn--primary" data-magnet>
                {wdFinal.primaryCta} <ArrowRight aria-hidden />
              </Link>
              <a href="#website-types" className="wd-btn wd-btn--ghost" data-magnet>
                {wdFinal.secondaryCta}
              </a>
            </div>
            <ul className="wd-final__list">
              {wdFinal.highlights.map((h, i) => (
                <li key={h} style={{ "--i": i } as React.CSSProperties}>
                  <span className="wd-tick">
                    <Check aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="wd-final__stage">
            <SiteWall />
          </div>
        </div>
      </div>
    </section>
  );
}
