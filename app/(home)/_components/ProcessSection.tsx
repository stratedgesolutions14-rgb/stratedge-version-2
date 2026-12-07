import type { CSSProperties } from "react";
import { SectionHead } from "@/app/(home)/_components/SectionHead";
import type { HomeProcess } from "@/app/(home)/_types/home.types";

/**
 * The four steps on a track that fills in as the section scrolls into view.
 * Then a spark keeps running along the track, and each step pulses as the
 * spark reaches it.
 */
export function ProcessSection({ content }: { content: HomeProcess }) {
  return (
    <section className="proc" aria-labelledby="proc-title">
      <div className="home-container">
        <SectionHead id="proc-title" label={content.label} title={content.title} text={content.text} />
        <div className="proc__body" data-reveal>
          <span className="proc__track" aria-hidden="true">
            <span className="proc__fill" />
          </span>
          <span className="proc__runner" aria-hidden="true">
            <span className="proc__spark" />
          </span>
          <ol className="proc__steps">
            {content.steps.map((step, i) => (
              <li key={step.title} className="proc__step" style={{ "--i": i } as CSSProperties}>
                <span className="proc__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="proc__title">{step.title}</h3>
                <p className="proc__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
