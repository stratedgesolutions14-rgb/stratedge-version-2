"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { MiniSite } from "@/app/services/web-development-company/_components/MiniSite";
import type { WdServiceType } from "@/app/services/web-development-company/_types/webDevelopment.types";

/**
 * The kinds of website as a 3D carousel: the chosen one faces you, the others
 * stand angled to either side (it loops round). Each card carries a live
 * miniature of that kind of site. Change card with the tabs, the arrows, the
 * side cards, a swipe or the arrow keys. It moves on by itself, its tab's bar
 * filling as it waits, and holds while you point at it or work inside it.
 */
export function TypesShowcase({ items }: { items: WdServiceType[] }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const section = useRef<HTMLElement>(null);
  const dragFrom = useRef<number | null>(null);
  const count = items.length;

  // It only moves on by itself while it is on screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const go = (i: number) => setActive(((i % count) + count) % count);
  /** Where a card stands relative to the chosen one: -1 left, 0 front, 1 right. */
  const placeOf = (i: number) => ((i - active + count + 1) % count) - 1;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(active - 1);
    if (e.key === "ArrowRight") go(active + 1);
  };
  const onPointerDown = (e: PointerEvent) => {
    dragFrom.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (dragFrom.current === null) return;
    const dx = e.clientX - dragFrom.current;
    dragFrom.current = null;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={section}
      className="wd-car"
      id="website-types"
      data-seen={seen}
      aria-roledescription="carousel"
      aria-label="Types of website"
    >
      <div className="wd-wrap" onKeyDown={onKeyDown}>
        <div
          className="wd-car__stage"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (dragFrom.current = null)}
        >
          {items.map((s, i) => {
            const place = placeOf(i);
            return (
              <article
                key={s.key}
                className="wd-car__card"
                data-place={place === 0 ? "front" : place < 0 ? "left" : "right"}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${s.title}`}
                aria-hidden={place !== 0}
                inert={place !== 0}
              >
                <div className="wd-car__preview">
                  <MiniSite kind={s.key} tone={i * 2} />
                  <span className="wd-sr">{s.imageAlt}</span>
                </div>
                <div className="wd-car__copy">
                  <p className="wd-car__count">
                    {String(i + 1).padStart(2, "0")} <span>/ {String(count).padStart(2, "0")}</span>
                  </p>
                  <h3 className="font-heading">{s.title}</h3>
                  <p className="wd-car__tag">{s.tagline.join(" · ")}</p>
                  <p className="wd-car__body">{s.body}</p>
                  <ul>
                    {s.points.map((p, k) => (
                      <li key={p} style={{ "--k": k } as CSSProperties}>
                        <Check aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <p className="wd-car__best">
                    <strong>Best for:</strong> {s.bestFor}
                  </p>
                </div>
              </article>
            );
          })}
          {/* The side cards bring themselves to the front when clicked. */}
          <button type="button" className="wd-car__side wd-car__side--left" tabIndex={-1} aria-hidden="true" onClick={() => go(active - 1)} />
          <button type="button" className="wd-car__side wd-car__side--right" tabIndex={-1} aria-hidden="true" onClick={() => go(active + 1)} />
        </div>

        <div className="wd-car__controls">
          <button type="button" className="wd-car__arrow" aria-label="Previous type" onClick={() => go(active - 1)}>
            <ChevronLeft aria-hidden />
          </button>
          <div className="wd-car__tabs" role="tablist" aria-label="Choose a type of website">
            {items.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                className="wd-car__tab"
                onClick={() => go(i)}
              >
                {s.title.replace(" Website Development", "")}
                {/* Fills while the card waits; when full, the next card comes in. */}
                {i === active ? (
                  <i key={active} className="wd-car__timer" onAnimationEnd={() => go(active + 1)} aria-hidden="true" />
                ) : null}
              </button>
            ))}
          </div>
          <button type="button" className="wd-car__arrow" aria-label="Next type" onClick={() => go(active + 1)}>
            <ChevronRight aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
