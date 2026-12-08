import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { MilestoneRoute } from "@/app/(home)/_components/MilestoneRoute";
import { PointerGlow } from "@/app/(home)/_components/PointerGlow";
import type { HomeFinalCta } from "@/app/(home)/_types/home.types";

/**
 * The closing call to action. Soft brand lights drift behind the text (an
 * aurora) and one follows the pointer. Beneath the heading, the visitor drags
 * an orb along the route through the process steps to the milestone flag
 * (MilestoneRoute); when it gets there, the buttons light up. The heading's
 * words rise out of a blur as it scrolls in.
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
        <h2 id="final-title" className="final__title">
          {content.title.split(" ").map((word, i) => (
            <span key={i} className="final__word" style={{ "--w": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </h2>
        <p className="final__text">{content.text}</p>
      </div>

      <div className="home-container">
        <MilestoneRoute steps={content.journey} goal={content.goal} />

        <div className="final__actions">
          <Link href={content.primary.href} className="home-btn home-btn--primary home-btn--lg final__primary">
            {content.primary.label}
            <ArrowUpRight className="home-btn__icon" aria-hidden="true" />
          </Link>
          <Link href={content.secondary.href} className="home-btn home-btn--outline-light home-btn--lg final__secondary">
            {content.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
