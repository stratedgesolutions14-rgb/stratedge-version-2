"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ClientLogo } from "@/app/(home)/_types/home.types";

/**
 * Client logos in a straight strip that keeps sliding left. The list is drawn
 * twice so the strip loops without a seam; only the first copy is read out.
 * It stops on hover, on keyboard focus and with the pause button. With
 * reduced motion the logos sit still in wrapped rows.
 */
export function LogoMarquee({ logos }: { logos: ClientLogo[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="logo-marquee" data-reveal data-paused={paused || undefined}>
      <div className="logo-marquee__viewport">
        <ul className="logo-marquee__track">
          {[0, 1].map((copy) =>
            logos.map((logo) => (
              <li
                key={`${copy}-${logo.logoSrc}`}
                className="logo-marquee__card"
                aria-hidden={copy > 0 || undefined}
                data-repeat={copy > 0 || undefined}
              >
                <Image
                  src={logo.logoSrc}
                  alt={copy > 0 ? "" : `${logo.name} logo`}
                  width={160}
                  height={80}
                  sizes="160px"
                  draggable={false}
                />
              </li>
            )),
          )}
        </ul>
      </div>
      <button
        type="button"
        className="logo-marquee__toggle"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
        aria-label={paused ? "Play client logos" : "Pause client logos"}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
}
