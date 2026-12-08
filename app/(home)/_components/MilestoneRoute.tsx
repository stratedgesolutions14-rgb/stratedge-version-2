"use client";

import { useRef, type CSSProperties } from "react";
import { ChevronsRight, Flag } from "lucide-react";
import { useJourneyDrag } from "@/app/(home)/_hooks/useJourneyDrag";
import {
  JOURNEY_H,
  JOURNEY_W,
  getJourneyPath,
  getJourneyPoint,
  getJourneyStops,
} from "@/app/(home)/_services/journey.service";
import type { ProcessStep } from "@/app/(home)/_types/home.types";

const SPARKS = 14;

/**
 * The route to the milestone, to be travelled by hand: the visitor drags a
 * glowing orb along the curve through the process steps (or presses the
 * route, or uses the arrow keys). The line lights up behind it, each stop
 * lights as it is passed, and the step it is at is told beneath. At the flag
 * sparks burst out and the flag rises; the section's buttons light up
 * (styles in sections.css, "The route to the milestone").
 */
export function MilestoneRoute({ steps, goal }: { steps: ProcessStep[]; goal: string }) {
  const area = useRef<HTMLDivElement>(null);
  const stops = getJourneyStops(steps.length + 1);
  const legs = stops.length - 1;
  const first = stops[0];
  const last = stops[legs];
  const { progress, dragging, moved, pointer, onKeyDown } = useJourneyDrag(area, stops.length, [
    first.x / JOURNEY_W,
    last.x / JOURNEY_W,
  ]);

  const orb = getJourneyPoint(stops, progress);
  const active = Math.round(progress * legs);
  const arrived = progress > 0.995;
  const step = steps[active];
  const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / JOURNEY_W) * 100}%`, top: `${(p.y / JOURNEY_H) * 100}%` });

  return (
    <div
      className="route"
      data-reveal
      data-dragging={dragging || undefined}
      data-moved={moved || undefined}
      data-arrived={arrived || undefined}
    >
      <div ref={area} className="route__area" {...pointer}>
        <svg className="route__svg" viewBox={`0 0 ${JOURNEY_W} ${JOURNEY_H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="route-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#ff4d6a" />
              <stop offset="0.5" stopColor="#f06aa0" />
              <stop offset="1" stopColor="#c58cff" />
            </linearGradient>
            <clipPath id="route-done">
              <rect x="0" y="-20" width={orb.x} height={JOURNEY_H + 40} />
            </clipPath>
          </defs>
          <path d={getJourneyPath(stops)} className="route__track" />
          <path d={getJourneyPath(stops)} className="route__line" clipPath="url(#route-done)" />
        </svg>

        {stops.map((p, i) => {
          const isGoal = i === legs;
          return (
            <span
              key={i}
              aria-hidden="true"
              className="route__stop"
              data-goal={isGoal || undefined}
              data-low={p.y > JOURNEY_H / 2 || undefined}
              data-passed={progress >= i / legs - 0.001 || undefined}
              data-current={i === active || undefined}
              style={{ ...pct(p), "--k": i } as CSSProperties}
            >
              <i className="route__dot">
                {isGoal ? (
                  <>
                    <Flag />
                    {Array.from({ length: SPARKS }, (_, s) => (
                      <b key={s} className="route__spark" style={{ "--a": `${(s * 360) / SPARKS}deg` } as CSSProperties} />
                    ))}
                  </>
                ) : null}
              </i>
              <b className="route__label">{isGoal ? goal : steps[i].title}</b>
            </span>
          );
        })}

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Route to the ${goal.toLowerCase()}`}
          aria-valuemin={0}
          aria-valuemax={legs}
          aria-valuenow={active}
          aria-valuetext={step ? step.title : goal}
          onKeyDown={onKeyDown}
          className="route__orb"
          style={pct(orb)}
        >
          <ChevronsRight aria-hidden="true" />
          <span className="route__hint" aria-hidden="true">
            Drag
          </span>
        </div>
      </div>

      <div className="route__readout" aria-live="polite">
        <div key={active} className="route__card">
          {step ? (
            <>
              <span className="route__num">
                {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
              <strong className="route__title">{step.title}</strong>
              <p className="route__text">{step.text}</p>
            </>
          ) : (
            <strong className="route__title route__title--goal">
              <Flag aria-hidden="true" /> {goal}
            </strong>
          )}
        </div>
      </div>
    </div>
  );
}
