import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { HeroBuild } from "@/app/(home)/_components/HeroBuild";
import { SilkBackdrop } from "@/app/(home)/_components/SilkBackdrop";
import { TiltGroup } from "@/app/(home)/_components/TiltGroup";
import type { HomeHero as HomeHeroContent } from "@/app/(home)/_types/home.types";

/**
 * The hero, one screen made from the brief's hero copy: the labels and the
 * headline and the statement, with a panel beside them that acts out the
 * headline, building each service from sketch to finished (HeroBuild); then a rule, and the closing paragraph
 * beside the two links. The silk moves behind it and the rocket
 * (RocketLayer) flies over.
 */
export function HomeHero({ content }: { content: HomeHeroContent }) {
  const [statement, closing] = content.paragraphs;

  // Each letter's position across both headline lines, for its stagger delay.
  const lines = content.titleLines.map((line, lineIndex) => {
    let offset = content.titleLines.slice(0, lineIndex).join("").replace(/ /g, "").length;
    return line.split(" ").map((word) => {
      const start = offset;
      offset += word.length;
      return { word, start };
    });
  });

  return (
    <section className="hero home-light" aria-labelledby="hero-title">
      <div className="hero__stage" aria-hidden="true">
        <SilkBackdrop />
      </div>

      <div className="home-container hero__content">
        <div className="hero__top">
          <div className="hero__intro">
            <TiltGroup selector=".hero__title" maxDeg={6}>
              <p className="hero__labels">
                {content.labels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </p>
              <h1 id="hero-title" className="hero__title">
                <span className="sr-only">{content.titleLines.join(" ")}</span>
                {lines.map((words, lineIndex) => (
                  <span
                    key={lineIndex}
                    className={`hero__line hero__line--${lineIndex + 1}`}
                    aria-hidden="true"
                    style={
                      {
                        "--start": words[0].start,
                        "--len": words.reduce((sum, { word }) => sum + word.length, 0),
                      } as CSSProperties
                    }
                  >
                    {words.map(({ word, start }) => (
                      <span key={word} className="hero__word">
                        {Array.from(word).map((char, charIndex) => (
                          <span
                            key={`${char}${charIndex}`}
                            className="hero__char"
                            style={{ "--i": start + charIndex } as CSSProperties}
                          >
                            {char}
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
            </TiltGroup>

            <p className="hero__lead">{statement}</p>
          </div>
          <HeroBuild services={content.builds} />
        </div>

        <div className="hero__closing">
          <p className="hero__text">{closing}</p>
          <div className="hero__actions">
            <Link href={content.primary.href} className="home-btn home-btn--primary">
              {content.primary.label}
              <ArrowRight aria-hidden="true" className="home-btn__icon" />
            </Link>
            <Link href={content.secondary.href} className="home-btn home-btn--ghost">
              {content.secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
