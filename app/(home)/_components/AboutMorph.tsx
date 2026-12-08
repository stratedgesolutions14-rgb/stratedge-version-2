"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Code2, Lightbulb, Target } from "lucide-react";
import { useParticleMorph } from "@/app/(home)/_hooks/useParticleMorph";

/** How long each shape holds before the particles move on (ms). */
const HOLD = 4200;
const ICONS = [Code2, Lightbulb, Target];

/**
 * Beside the About text: a cloud of light that assembles into a symbol for
 * each strength the copy names (code, a lightbulb, a target) and swirls from
 * one to the next. The buttons beneath name the strength on screen and jump
 * to any of them; a bar fills while each holds. The pointer scatters the
 * particles.
 */
export function AboutMorph({ pillars }: { pillars: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  useParticleMorph(canvasRef, active);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % pillars.length), HOLD);
    return () => window.clearTimeout(timer);
  }, [active, pillars.length]);

  return (
    <div className="morph" style={{ "--hold": `${HOLD}ms` } as CSSProperties}>
      <div className="morph__stage">
        <span className="morph__glow" data-tone={active} aria-hidden="true" />
        <canvas ref={canvasRef} className="morph__canvas" aria-hidden="true" />
      </div>
      <div className="morph__tabs">
        {pillars.map((pillar, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <button
              key={pillar}
              type="button"
              className="morph__tab"
              data-tone={i}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Icon aria-hidden="true" />
              <span>{pillar}</span>
              {i === active ? <i key={active} className="morph__bar" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
