"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CrewMember } from "@/app/our-team/_types/ourTeam.types";

const DRIFT_DEG_PER_S = 5; // 36° per card → a new card roughly every 7s

function Portrait({ member, index }: { member: CrewMember; index: number }) {
  if (member.image) {
    return (
      <Image
        src={member.image}
        alt={member.name || `Team member ${index + 1}`}
        fill
        quality={90}
        sizes="(min-width: 768px) 240px, 160px"
        className="tw-card3d__img"
        draggable={false}
      />
    );
  }
  return (
    <span className="tw-card3d__ph" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="15" r="7" />
        <path d="M6 40c0-9 6-14 14-14s14 5 14 14z" />
      </svg>
    </span>
  );
}

/**
 * 3D ring of team portraits. Cards always face the viewer and rest so that four are in front at once.
 * Auto-advances, drag/swipe or arrows to rotate, tap a card to bring it forward, hover to spotlight.
 */
export function TeamOrbit({ crew }: { crew: CrewMember[] }) {
  const n = crew.length;
  const step = 360 / n;
  const half = step / 2; // offset so two cards straddle the centre → four visible in front

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const target = useRef(-half);
  const current = useRef(-half);
  const paused = useRef(false);
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const snap = (deg: number) => Math.round((deg + half) / step) * step - half;

  const goTo = useCallback(
    (i: number) => {
      // put card i just left of centre (nearest equivalent rotation)
      const base = -half - i * step;
      const turns = Math.round((current.current - base) / 360);
      target.current = base + turns * 360;
    },
    [half, step],
  );

  const nudge = useCallback(
    (dir: 1 | -1) => {
      target.current = Math.round((target.current + half) / step) * step - half - dir * step;
    },
    [half, step],
  );

  // render loop: ease current → target and position each card (billboarded, depth-scaled)
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // slow continuous drift (one card every ~7s); pauses on hover, drag or hidden tab
      if (!reduce && !paused.current && !drag.current && !document.hidden) target.current -= DRIFT_DEG_PER_S * dt;
      current.current += (target.current - current.current) * 0.075;
      const stage = stageRef.current;
      if (stage) {
        const cw = cardRefs.current[0]?.offsetWidth ?? 220;
        const gap = cw * 1.12; // even spacing between neighbouring cards
        cardRefs.current.forEach((el, i) => {
          if (!el) return;
          // slot position relative to centre: ±0.5 and ±1.5 are the four front cards
          let deg = (current.current + i * step) % 360;
          if (deg > 180) deg -= 360;
          if (deg <= -180) deg += 360;
          const s = deg / step;
          const a = Math.abs(s);
          const x = s * gap;
          const z = -Math.pow(a, 1.4) * cw * 0.28; // gentle curve back at the edges
          const ry = -s * 9;
          const f = Math.max(0, Math.min(1, 2.6 - a)); // full for the front four, fades beyond
          el.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
          el.style.zIndex = String(100 - Math.round(a * 10));
          el.style.setProperty("--f", f.toFixed(3));
          el.style.visibility = a > 3 ? "hidden" : "visible";
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: target.current, moved: false };
    justDragged.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    target.current = drag.current.start + dx * 0.14; // ≈ cards follow the finger
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    justDragged.current = drag.current.moved;
    drag.current = null;
    target.current = snap(target.current);
  };

  return (
    <div
      className="tw-carousel"
      data-reveal
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => {
        paused.current = false;
        setHovered(null);
      }}
    >
      <div
        className="tw-carousel__stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div className="tw-carousel__floor" aria-hidden="true" />
        <div className="tw-carousel__ring">
          {crew.map((m, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`tw-card3d ${hovered === i ? "is-hover" : ""}`}
              onClick={() => !justDragged.current && goTo(i)}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
              role="button"
              tabIndex={-1}
              aria-label={m.name ? `${m.name}, ${m.role}` : `Team member ${i + 1}, revealing soon`}
            >
              <div className="tw-card3d__inner">
                <Portrait member={m} index={i} />
                <span className="tw-card3d__shine" aria-hidden="true" />
                <span className="tw-card3d__label">
                  <b>{m.name || "Revealing soon"}</b>
                  <small>{m.role || "New face joining the crew"}</small>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tw-carousel__bar">
        <button type="button" className="tw-carousel__btn" onClick={() => nudge(-1)} aria-label="Previous team members">
          ←
        </button>
        <button type="button" className="tw-carousel__btn" onClick={() => nudge(1)} aria-label="Next team members">
          →
        </button>
      </div>
    </div>
  );
}
