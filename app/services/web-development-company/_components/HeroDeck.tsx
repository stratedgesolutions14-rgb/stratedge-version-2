"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { MiniSite } from "@/app/services/web-development-company/_components/MiniSite";
import type { MiniKind } from "@/app/services/web-development-company/_types/webDevelopment.types";
import { DECK_PICK, DECK_SHOWN } from "@/app/services/web-development-company/_components/HeroTags";

const kinds: MiniKind[] = ["static", "dynamic", "ecommerce"];

/** Hero visual: a 3-card deck of mini websites — the front card flies out and tucks to the back on a loop. */
export function HeroDeck({ tags, trust, label }: { tags: string[]; trust: { strong: string; rest: string }[]; label: string }) {
  const [front, setFront] = useState(0);
  const [cycle, setCycle] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  const holdUntil = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (paused.current || document.hidden || Date.now() < holdUntil.current) return;
      setFront((f) => (f + 1) % kinds.length);
      setCycle((c) => c + 1);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // keep the hero tags in step: tell them which card is in front…
  const frontRef = useRef(0);
  useEffect(() => {
    frontRef.current = front;
    window.dispatchEvent(new CustomEvent(DECK_SHOWN, { detail: front }));
  }, [front]);
  // …and bring a card to the front when its tag is clicked (then hold it for a few seconds)
  useEffect(() => {
    const on = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      holdUntil.current = Date.now() + 6000;
      if (i === frontRef.current) return;
      setFront(i);
      setCycle((c) => c + 1);
    };
    window.addEventListener(DECK_PICK, on);
    return () => window.removeEventListener(DECK_PICK, on);
  }, []);

  // cursor tilt
  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${(-((e.clientY - b.top) / b.height - 0.5) * 14).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width - 0.5) * 18).toFixed(2)}deg`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      className="wd-deck"
      ref={box}
      role="img"
      aria-label={label}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <div className="wd-deck__orbit" aria-hidden="true" />
      <div className="wd-deck__orbit wd-deck__orbit--b" aria-hidden="true" />
      <div className="wd-deck__stack" aria-hidden="true">
        {kinds.map((k, i) => {
          const rel = (i - front + kinds.length) % kinds.length;
          const justLeft = rel === kinds.length - 1 && cycle > 0;
          return (
            <div key={k} className={`wd-deck__card is-p${rel} ${justLeft ? (cycle % 2 ? "is-out-a" : "is-out-b") : ""}`}>
              <MiniSite kind={k} tone={i * 2} label={tags[i]} />
            </div>
          );
        })}
      </div>
      <ul className="wd-deck__chips" aria-hidden="true">
        {trust.map((t, i) => (
          <li key={t.strong} className={`wd-deck__chip wd-deck__chip--${i}`}>
            <span className="wd-tick">
              <Check />
            </span>
            <span>
              <strong>{t.strong}</strong>
              <small>{t.rest}</small>
            </span>
          </li>
        ))}
      </ul>
      <div className="wd-deck__dots" aria-hidden="true">
        {kinds.map((k, i) => (
          <i key={k} className={i === front ? "is-on" : ""} />
        ))}
      </div>
    </div>
  );
}
