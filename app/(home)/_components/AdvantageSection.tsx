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

export function AdvantageSection({ content }: { content: HomeAdvantage }) {
  return (
    <section className="adv home-light" aria-labelledby="adv-title">
      <div className="home-container adv__grid">
        <div className="adv__intro">
          <SectionHead id="adv-title" label={content.label} title={content.title} text={content.text} />
        </div>
        <ul className="adv__list">
          {content.points.map((point, i) => {
            const Icon = ICONS[point.icon];
            return (
              <li key={point.title} className="adv__item" data-reveal style={{ "--i": i } as CSSProperties}>
                <span className="adv__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3 className="adv__title">{point.title}</h3>
                  <p className="adv__text">{point.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
