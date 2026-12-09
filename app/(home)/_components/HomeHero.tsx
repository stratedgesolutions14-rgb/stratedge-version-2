import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSkyline } from "@/app/(home)/_components/HeroSkyline";
import { HeroTicker } from "@/app/(home)/_components/HeroTicker";
import { HeroTitle } from "@/app/(home)/_components/HeroTitle";
import { SilkBackdrop } from "@/app/(home)/_components/SilkBackdrop";
import type { HomeHero as HomeHeroContent } from "@/app/(home)/_types/home.types";

/**
 * The hero, one centred column made from the brief's hero copy: the labels,
 * the headline (HeroTitle), a ticker rolling through the services, the
 * statement, the two links and the closing line. The silk folds behind it, over a line-drawn skyline of
 * tech (HeroSkyline), and the rocket (RocketLayer) flies over.
 */
export function HomeHero({ content }: { content: HomeHeroContent }) {
  const [statement, closing] = content.paragraphs;

  return (
    <section className="hero home-light" aria-labelledby="hero-title">
      <div className="hero__stage" aria-hidden="true">
        <SilkBackdrop />
        <HeroSkyline />
        <span className="hero__halo" />
      </div>

      <div className="home-container hero__content">
        <p className="hero__labels">
          {content.labels.map((label, i) => (
            <Fragment key={label}>
              {i > 0 && <span className="hero__link" aria-hidden="true" style={{ "--n": i } as CSSProperties} />}
              <span className="hero__label" style={{ "--n": i } as CSSProperties}>
                <span>{label}</span>
              </span>
            </Fragment>
          ))}
        </p>

        <HeroTitle lines={content.titleLines} />
        <HeroTicker services={content.services} />

        <p className="hero__lead">{statement}</p>

        <div className="hero__actions">
          <Link href={content.primary.href} className="home-btn home-btn--primary home-btn--lg">
            {content.primary.label}
            <ArrowRight aria-hidden="true" className="home-btn__icon" />
          </Link>
          <Link href={content.secondary.href} className="home-btn home-btn--ghost home-btn--lg">
            {content.secondary.label}
          </Link>
        </div>

        <p className="hero__text">{closing}</p>
      </div>
    </section>
  );
}
