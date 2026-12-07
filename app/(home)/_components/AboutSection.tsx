import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { DeviceShowcase } from "@/app/(home)/_components/DeviceShowcase";
import { UnfoldSection } from "@/app/(home)/_components/UnfoldSection";
import type { HomeAbout } from "@/app/(home)/_types/home.types";

/**
 * Who we are. Beside the text, a 3D device turns into each core service in
 * turn (DeviceShowcase); the paragraphs light up one after another as the
 * section scrolls in.
 * The first paragraph is the lead.
 */
export function AboutSection({ content }: { content: HomeAbout }) {
  return (
    <UnfoldSection className="about" labelledBy="about-title">
      <div className="home-container about__grid">
        <div className="about__media">
          <DeviceShowcase services={content.showcase} demo={content.demo} />
        </div>

        <div className="about__copy">
          <p className="sh__label">{content.label}</p>
          <h2 id="about-title" className="sh__title" data-perch="end">
            {content.title}
          </h2>
          {content.paragraphs.map((text, i) => (
            <p
              key={text}
              className={`about__text${i === 0 ? " about__text--lead" : ""}`}
              style={{ "--k": i } as CSSProperties}
            >
              {text}
            </p>
          ))}
          <Link href={content.cta.href} className="home-btn home-btn--ghost">
            {content.cta.label}
            <ArrowRight aria-hidden="true" className="home-btn__icon" />
          </Link>
        </div>
      </div>
    </UnfoldSection>
  );
}
