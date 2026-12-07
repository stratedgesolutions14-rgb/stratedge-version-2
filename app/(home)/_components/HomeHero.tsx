import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { HeroScroller } from "@/app/(home)/_components/HeroScroller";
import { SilkBackdrop } from "@/app/(home)/_components/SilkBackdrop";
import { TiltGroup } from "@/app/(home)/_components/TiltGroup";
import type { HomeHero as HomeHeroContent } from "@/app/(home)/_types/home.types";

/**
 * The hero, pinned while you scroll through two scenes made from the brief's
 * hero copy: the headline, then the story (the first paragraph as a lead that
 * lights up word by word, the second paragraph and the two links). Without
 * motion the two simply stack. The butterfly (ButterflyLayer) flies over all three.
 */
export function HomeHero({ content }: { content: HomeHeroContent }) {
  const [statement, closing] = content.paragraphs;
  const statementWords = statement.split(" ");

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
    <HeroScroller>
      <div className="hero__sticky">
        <div className="hero__stage" aria-hidden="true">
          <SilkBackdrop />
        </div>

        <div className="home-container hero__scenes">
          <TiltGroup selector=".hero__title" maxDeg={6} className="hero__scene hero__scene--title">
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

          <div className="hero__scene hero__scene--story" data-hero-scene="1">
            <p className="hero__lead" style={{ "--n": statementWords.length } as CSSProperties}>
              {statementWords.map((word, i) => (
                <span key={`${word}${i}`} className="hero__sword" style={{ "--k": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </p>
            <div className="hero__closing">
              <p className="hero__text">{closing}</p>
              <div className="hero__actions">
              <Link href={content.primary.href} className="home-btn home-btn--primary">
                {content.primary.label}
                <ArrowRight aria-hidden="true" className="home-btn__icon" />
              </Link>
              <Link href={content.secondary.href} className="home-btn home-btn--outline-light">
                {content.secondary.label}
              </Link>
              </div>
            </div>
          </div>
        </div>

        <ol className="hero__steps" aria-hidden="true">
          <li />
          <li />
        </ol>
        <span className="hero__cue" aria-hidden="true" />
      </div>
    </HeroScroller>
  );
}
