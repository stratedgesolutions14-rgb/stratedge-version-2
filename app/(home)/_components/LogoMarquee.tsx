"use client";

import { useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { LogoCard } from "@/app/(home)/_components/LogoCard";
import type { ClientLogo } from "@/app/(home)/_types/home.types";

/** One pass of the strip holds at least this many cards, so even a short
 * list fills the widest screen before it repeats. */
const MIN_CARDS = 10;
/** Seconds each card takes to slide one card's width: keeps every strip at
 * the same speed whatever its length. */
const SECONDS_PER_CARD = 8;

/**
 * Client logos in a straight strip that keeps sliding (left, or right with
 * `reverse`). One pass repeats the list until it is long enough, and the pass
 * is drawn twice so the strip loops without a seam; only the first logo of
 * each is read out. It stops on hover, on keyboard focus and with the pause
 * button. With reduced motion the logos sit still in wrapped rows.
 */
export function LogoMarquee({
  logos,
  label,
  reverse = false,
}: {
  logos: ClientLogo[];
  label: string;
  reverse?: boolean;
}) {
  const [paused, setPaused] = useState(false);

  const repeats = Math.ceil(MIN_CARDS / logos.length);
  const pass = Array.from({ length: repeats }, () => logos).flat();
  const style = { "--marquee-duration": `${pass.length * SECONDS_PER_CARD}s` } as CSSProperties;

  return (
    <div
      className="logo-marquee"
      data-reveal
      data-paused={paused || undefined}
      data-reverse={reverse || undefined}
      style={style}
    >
      <div className="logo-marquee__viewport">
        <ul className="logo-marquee__track" aria-label={label}>
          {[...pass, ...pass].map((logo, index) => (
            <LogoCard key={index} logo={logo} repeat={index >= logos.length} />
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="logo-marquee__toggle"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
        aria-label={paused ? `Play ${label} logos` : `Pause ${label} logos`}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
}
