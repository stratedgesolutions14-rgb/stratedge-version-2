import type { CSSProperties } from "react";
import { BadgeCheck, Compass, Layers, Rocket, SlidersHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHead } from "@/app/(home)/_components/SectionHead";
import type { AdvantageIcon, HomeAdvantage } from "@/app/(home)/_types/home.types";

const ICONS: Record<AdvantageIcon, LucideIcon> = {
  strategy: Compass,
  integrated: Layers,
  tailored: SlidersHorizontal,
  quality: BadgeCheck,
  future: Rocket,
};

/**
 * The StratEdge advantage: the heading on the left, and every point at once
 * on the right as a grid of flip cards (the first one wide). The front shows
 * the icon in a circle and the title; hovering, focusing or tapping a card
 * turns it over to the description on the brand gradient.
 */
export function AdvantageSection({ content }: { content: HomeAdvantage }) {
  return (
    <section className="adv home-light" aria-labelledby="adv-title">
      <div className="home-container adv__layout">
        <SectionHead id="adv-title" label={content.label} title={content.title} text={content.text} />

        <ul className="adv__grid" data-reveal>
          {content.points.map((point, i) => {
            const Icon = ICONS[point.icon];
            return (
              <li key={point.title} className="adv__card" style={{ "--i": i } as CSSProperties} tabIndex={0}>
                <div className="adv__flip">
                  <div className="adv__face adv__face--front">
                    <span className="adv__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3 className="adv__title">{point.title}</h3>
                  </div>
                  <div className="adv__face adv__face--back">
                    <span className="adv__icon adv__icon--sm" aria-hidden="true">
                      <Icon />
                    </span>
                    <p className="adv__text">{point.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
