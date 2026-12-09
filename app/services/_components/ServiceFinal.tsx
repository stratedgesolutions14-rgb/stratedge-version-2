import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServicePageContent } from "@/types/servicePage.types";
import { ServiceWall } from "@/components/sections/ServiceWall";
import "@/app/services/_styles/final-wall.css";

const CONTACT = "/contact";

/** Closing call to action: copy on the left, a wall of service-themed tiles on the right; zooms to full screen on scroll. */
export function ServiceFinal({ c, highlights }: { c: ServicePageContent; highlights: string[] }) {
  const paras = c.final.paragraphs.length > 2 ? [c.final.paragraphs[0], c.final.paragraphs[c.final.paragraphs.length - 1]] : c.final.paragraphs;
  return (
    <section className="sv-final" data-zoom>
      <div className="sv-final__sticky">
        <div className="sv-final__card">
          <div className="sv-final__copy">
            <h2 className="sv-h2 font-heading">{c.final.title}</h2>
            {paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="sv-hero__ctas">
              <Link href={CONTACT} className="sv-btn sv-btn--primary" data-magnet>
                {c.final.cta} <ArrowRight aria-hidden />
              </Link>
              <a href="#services" className="sv-btn sv-btn--ghost" data-magnet>
                Explore Our Services
              </a>
            </div>
            <ul className="sv-final__list">
              {highlights.map((h) => (
                <li key={h}>
                  <span className="sv-final__tick">
                    <Check aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-final__stage">
            <ServiceWall kinds={[c.kind]} />
          </div>
        </div>
      </div>
    </section>
  );
}
