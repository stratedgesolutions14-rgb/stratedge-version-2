import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { PointerGlow } from "@/app/(home)/_components/PointerGlow";
import { ServiceWall } from "@/components/sections/ServiceWall";
import type { HomeFinalCta } from "@/app/(home)/_types/home.types";

/**
 * The closing call to action. Soft brand lights drift behind it (an aurora)
 * and one follows the pointer. The copy, buttons and process steps sit on the
 * left; on the right a tilted wall of tiles from every service we offer
 * scrolls by. The heading's words rise out of a blur as it scrolls in.
 */
export function FinalCta({ content }: { content: HomeFinalCta }) {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="final__aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <PointerGlow className="final__glow" />

      <div className="home-container final__inner" data-reveal>
        <div>
          <h2 id="final-title" className="final__title">
            {content.title.split(" ").map((word, i) => (
              <span key={i} className="final__word" style={{ "--w": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </h2>
          <p className="final__text">{content.text}</p>

          <div className="final__actions">
            <Link href={content.primary.href} className="home-btn home-btn--primary home-btn--lg final__primary">
              {content.primary.label}
              <ArrowUpRight className="home-btn__icon" aria-hidden="true" />
            </Link>
            <Link href={content.secondary.href} className="home-btn home-btn--outline-light home-btn--lg final__secondary">
              {content.secondary.label}
            </Link>
          </div>

          <ul className="final__list">
            {content.journey.map((step) => (
              <li key={step.title}>
                <span className="final__tick">
                  <Check aria-hidden="true" />
                </span>
                {step.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="final__stage">
          <ServiceWall kinds={["web", "seo", "social", "ads", "video", "billing", "erp"]} />
        </div>
      </div>
    </section>
  );
}
