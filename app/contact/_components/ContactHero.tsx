"use client";

import Link from "next/link";
import { useState } from "react";
import type { CSSProperties } from "react";
import { Mail, PhoneCall } from "lucide-react";
import { DIAL_DIGITS, useRotaryDial } from "@/app/contact/_hooks/useRotaryDial";
import { useSway } from "@/app/contact/_hooks/useSway";
import type { ContactHeroContent } from "@/app/contact/_types/contact.types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type ContactHeroProps = {
  content: ContactHeroContent;
};

/**
 * The contact page opens on a working rotary phone dial that drops in on its
 * cord and waits. The office buttons put that office's number in the middle,
 * ready to call. Drag a number round to the finger stop and let go to dial it
 * yourself; when the digits match an office, the dial offers to call it.
 * It only turns when the visitor turns it.
 */
export function ContactHero({ content }: ContactHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, swayProps } = useSway<HTMLDivElement>(prefersReducedMotion);
  const { wheel, dialed, isBusy, isDragging, wheelProps, dialDigit, clear } =
    useRotaryDial(
      content.offices.map((item) => item.dialDigits),
      prefersReducedMotion,
    );
  const [selected, setSelected] = useState(0);

  const office = content.offices[selected];
  const match = content.offices.find((item) => item.dialDigits === dialed);
  const isOnTheWay = content.offices.some((item) => item.dialDigits.startsWith(dialed));

  const chooseOffice = (i: number) => {
    setSelected(i);
    clear();
  };

  return (
    <section className="ct-hero" aria-labelledby="ct-title" {...swayProps}>
      <span className="ct-hero__glow" aria-hidden="true" />

      <div className="ct-hero__inner">
        <div className="ct-hero__copy">
          <nav className="ct-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <h1 id="ct-title" className="ct-hero__title">
            {content.title}
          </h1>
          <p className="ct-hero__lead">{content.lead}</p>
          <div className="ct-hero__links">
            <a href="#ct-form" className="ct-hero__primary">
              Send a message
            </a>
            <a href={`mailto:${content.email}`} className="ct-hero__email">
              <Mail aria-hidden="true" />
              {content.email}
            </a>
          </div>
        </div>

        <div className="ct-phone">
          {/* The drop-in and the sway sit on separate wrappers so their transforms never fight. */}
          <div className="ct-phone__drop">
            <div ref={ref} className="ct-phone__swing">
              <svg
                className="ct-cord"
                viewBox={`0 0 40 ${content.cordHeight}`}
                aria-hidden="true"
                focusable="false"
              >
                <path d={content.cordPath} />
              </svg>

              <div className="ct-dial" data-dragging={isDragging}>
                <div
                  className="ct-dial__wheel"
                  role="group"
                  aria-label="Rotary dial"
                  style={{
                    transform: `rotate(${wheel.deg}deg)`,
                    transitionDuration: `${wheel.ms}ms`,
                  }}
                  {...wheelProps}
                >
                  {DIAL_DIGITS.map((digit, i) => (
                    <button
                      key={digit}
                      type="button"
                      className="ct-dial__hole"
                      data-hole={i}
                      style={{ "--i": i } as CSSProperties}
                      aria-label={`Dial ${digit}`}
                      // Only Enter or Space: a mouse or finger dials by dragging.
                      onClick={(event) => {
                        if (event.detail === 0) dialDigit(i);
                      }}
                    >
                      <span>{digit}</span>
                    </button>
                  ))}
                </div>
                <span className="ct-dial__stop" aria-hidden="true" />

                <div className="ct-dial__face" aria-live="polite">
                  {dialed ? (
                    <>
                      <span className="ct-dial__city">
                        {match ? match.city : isOnTheWay ? "Dialling…" : "Not one of our lines"}
                      </span>
                      <span className="ct-dial__digits">{match ? match.label : dialed}</span>
                      {match && !isBusy ? (
                        <a href={`tel:${match.tel}`} className="ct-dial__call">
                          <PhoneCall aria-hidden="true" />
                          Call {match.city}
                        </a>
                      ) : null}
                      {!match && !isBusy ? (
                        <button type="button" className="ct-dial__clear" onClick={clear}>
                          Clear
                        </button>
                      ) : null}
                    </>
                  ) : (
                    <>
                      <span className="ct-dial__city">{office.city}</span>
                      <span className="ct-dial__digits">{office.label}</span>
                      <a href={`tel:${office.tel}`} className="ct-dial__call">
                        <PhoneCall aria-hidden="true" />
                        Call {office.city}
                      </a>
                      <span className="ct-dial__hint">or drag a number to the stop</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="ct-offices" role="group" aria-label="Choose an office">
            {content.offices.map((item, i) => (
              <button
                key={item.tel}
                type="button"
                className="ct-office"
                aria-pressed={i === selected}
                onClick={() => chooseOffice(i)}
              >
                {item.city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
