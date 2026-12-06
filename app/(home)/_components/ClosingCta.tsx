"use client";

import Link from "next/link";
import { useState } from "react";
import type { CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { useAutoCarousel } from "@/app/(home)/_hooks/useAutoCarousel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ClosingCta as ClosingCtaContent } from "@/app/(home)/_types/home.types";

type ClosingCtaProps = {
  content: ClosingCtaContent;
};

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
/** Time per typed letter, the Enter press, and the pause on "Sent". */
const TYPE_MS = 95;
const SEND_MS = 320;
const HOLD_MS = 1500;

/**
 * The closing call to action as a keyboard. It types a visitor's request to
 * StratEdge one key at a time, presses Enter, and moves on to the next
 * request. The big Enter key is the real "Book a free demo" link.
 *
 * Like the carousels there is no timer: a hidden CSS animation times each
 * step and the next step starts when it ends, so pausing (off-screen, hover,
 * keyboard focus, reduced motion) simply freezes it.
 */
export function ClosingCta({ content }: ClosingCtaProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { index, isPaused, isPlaying, isOnScreen, next, togglePaused, observeRef, pauseProps } =
    useAutoCarousel(content.prompts.length);
  // 0..length: letters typed so far; length + 1: Enter is down; length + 2: sent.
  const [step, setStep] = useState(0);

  const prompt = content.prompts[index];
  // With reduced motion the first request shows in full until the visitor presses play.
  const showsStill = prefersReducedMotion && isPaused;
  const typed = showsStill ? prompt.length : Math.min(step, prompt.length);
  const isSending = step === prompt.length + 1;
  const isSent = step === prompt.length + 2;
  const lastLetter = typed > 0 && step <= prompt.length ? prompt[typed - 1].toUpperCase() : null;

  const advance = () => {
    if (isSent) {
      setStep(0);
      next();
    } else {
      setStep(step + 1);
    }
  };

  const stepMs = isSent ? HOLD_MS : isSending ? SEND_MS : TYPE_MS;

  return (
    <section
      ref={observeRef}
      className="kc"
      data-onscreen={isOnScreen}
      aria-labelledby="home-cta-title"
    >
      <span className="kc__glow" aria-hidden="true" />

      <div className="home-container kc__inner">
        <div className="kc__copy" data-reveal>
          <h2 id="home-cta-title" className="kc__title">
            {content.title}
          </h2>
          <p className="kc__text">{content.text}</p>
          <Link href={content.secondary.href} className="kc__secondary">
            {content.secondary.label}
          </Link>
        </div>

        <div className="kc__desk" data-reveal {...pauseProps}>
          <div className="kc__board">
            <div className="kc__screen" aria-hidden="true">
              <span className="kc__to">To: StratEdge Solutions</span>
              <span className="kc__message" data-sent={isSent}>
                {prompt.slice(0, typed)}
                <span className="kc__caret" />
              </span>
              <span className="kc__status" data-sent={isSent}>
                Sent
              </span>
            </div>

            <div className="kc__keys">
              <div className="kc__letters" aria-hidden="true">
                {KEY_ROWS.map((row, r) => (
                  <div key={row} className="kc__row" style={{ "--r": r } as CSSProperties}>
                    {[...row].map((letter) => (
                      <span key={letter} className="kc__key" data-down={letter === lastLetter}>
                        <span className="kc__cap">{letter}</span>
                      </span>
                    ))}
                  </div>
                ))}
                <div className="kc__row">
                  <span className="kc__key kc__key--space" data-down={lastLetter === " "}>
                    <span className="kc__cap" />
                  </span>
                </div>
              </div>

              <Link href={content.primary.href} className="kc__key kc__enter" data-down={isSending}>
                <span className="kc__cap">
                  <span className="kc__enter-label">{content.primary.label}</span>
                  <span className="kc__enter-glyph" aria-hidden="true">
                    ⏎
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <span
            // A new key restarts the timer for every step.
            key={`${index}-${step}`}
            className="kc__tick"
            aria-hidden="true"
            style={{
              animationDuration: `${stepMs}ms`,
              animationPlayState: isPlaying ? "running" : "paused",
            }}
            onAnimationEnd={advance}
          />

          {/* Not shown: keyboard users can tab here to stop the typing. */}
          <button
            type="button"
            className="kc__pause"
            onClick={togglePaused}
            aria-label={isPaused ? "Play typing animation" : "Pause typing animation"}
          >
            {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
