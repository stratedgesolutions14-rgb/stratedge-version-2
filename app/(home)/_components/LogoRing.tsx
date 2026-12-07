"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { useLogoRing } from "@/app/(home)/_hooks/useLogoRing";
import type { ClientLogo } from "@/app/(home)/_types/home.types";

/** Cards on the ring: the logos go round this many times, so the ring is full. */
const ROUNDS = 2;

/**
 * Client logos on a slowly turning 3D ring. Drag to spin it; it stops on
 * hover and with the pause button. Only the first round of logos is read out;
 * the repeat is hidden from assistive tech. With reduced motion the logos sit
 * still in wrapped rows.
 */
export function LogoRing({ logos }: { logos: ClientLogo[] }) {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  const stageRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLUListElement>(null);
  useLogoRing(stageRef, spinnerRef, pausedRef);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const cards = Array.from({ length: ROUNDS }, (_, round) => logos.map((logo) => ({ logo, round }))).flat();

  return (
    <div className="logo-ring" data-reveal>
      <div ref={stageRef} className="logo-ring__stage">
        <span className="logo-ring__floor" aria-hidden="true" />
        <ul ref={spinnerRef} className="logo-ring__spinner" style={{ "--n": cards.length } as CSSProperties}>
          {cards.map(({ logo, round }, i) => (
            <li
              key={`${round}-${logo.logoSrc}`}
              className="logo-ring__card"
              aria-hidden={round > 0 || undefined}
              data-repeat={round > 0 || undefined}
              style={{ "--i": i } as CSSProperties}
            >
              <Image
                src={logo.logoSrc}
                alt={round > 0 ? "" : `${logo.name} logo`}
                width={160}
                height={80}
                sizes="160px"
                draggable={false}
              />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="logo-ring__toggle"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
        aria-label={paused ? "Play client logos" : "Pause client logos"}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
}
