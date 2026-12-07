import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { HomeFinalCta } from "@/app/(home)/_types/home.types";

/**
 * Glass bubbles rising behind the text: left edge (%), size (rem), seconds to
 * rise and start offset (s). Kept mostly to the sides so the text stays clear.
 */
const BUBBLES = [
  [4, 3.2, 16, 0],
  [11, 1.4, 12, 5],
  [17, 2.4, 19, 9],
  [25, 1, 11, 2],
  [31, 1.8, 15, 12],
  [44, 1.1, 13, 7],
  [56, 1.5, 17, 1],
  [68, 1.2, 12, 10],
  [74, 2.8, 18, 4],
  [82, 1.3, 14, 8],
  [88, 3.6, 21, 13],
  [95, 1.6, 13, 3],
].map(([x, size, rise, offset]) => ({
  "--x": `${x}%`,
  "--size": `${size}rem`,
  "--rise": `${rise}s`,
  "--offset": `-${offset}s`,
}) as CSSProperties);

/**
 * The closing call to action, with no panel: glass bubbles drift up behind
 * the centred text. The heading's words come out of a blur as it scrolls in.
 */
export function FinalCta({ content }: { content: HomeFinalCta }) {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="final__sky" aria-hidden="true">
        {BUBBLES.map((style, i) => (
          <span key={i} className="final__bubble" style={style} />
        ))}
      </div>

      <div className="home-container final__inner" data-reveal>
        <h2 id="final-title" className="final__title" data-perch="end">
          {content.title.split(" ").map((word, i) => (
            <span key={i} className="final__word" style={{ "--w": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </h2>
        <p className="final__text">{content.text}</p>
        <div className="final__actions">
          <Link href={content.primary.href} className="home-btn home-btn--light home-btn--lg final__primary">
            {content.primary.label}
            <ArrowRight aria-hidden="true" className="home-btn__icon" />
          </Link>
          <Link href={content.secondary.href} className="home-btn home-btn--outline-light home-btn--lg">
            {content.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
