"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * A small butterfly in a glass circle, back to the top of the page. The ring
 * round it fills as the page scrolls; on click the butterfly flies off upward
 * while the page scrolls up (styles in globals.css, "Go to top").
 */
export function GoToTop() {
  const [visible, setVisible] = useState(false);
  const [flying, setFlying] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setVisible(window.scrollY > 300);
        ref.current?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (!reduce) setFlying(true);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollToTop}
      aria-label="Go to top"
      className="to-top"
      data-visible={visible || undefined}
      data-flying={flying || undefined}
      tabIndex={visible ? 0 : -1}
      style={{ "--progress": 0 } as CSSProperties}
    >
      <svg className="to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" pathLength={1} />
        <circle className="to-top__fill" cx="24" cy="24" r="22" pathLength={1} />
      </svg>
      <svg
        className="to-top__fly"
        viewBox="-20 -20 40 40"
        aria-hidden="true"
        onAnimationEnd={() => setFlying(false)}
      >
        <defs>
          <linearGradient id="to-top-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff8ab0" />
            <stop offset="0.55" stopColor="#ff4d6a" />
            <stop offset="1" stopColor="#c58cff" />
          </linearGradient>
        </defs>
        <g className="to-top__wing to-top__wing--left">
          <path d="M-1.5 -2 C-6 -14 -18 -15 -17 -6 C-16 0 -8 1 -1.5 0 Z" />
          <path d="M-1.5 1 C-8 2 -15 6 -12 12 C-9 16 -3 10 -1.5 3 Z" />
        </g>
        <g className="to-top__wing to-top__wing--right">
          <path d="M1.5 -2 C6 -14 18 -15 17 -6 C16 0 8 1 1.5 0 Z" />
          <path d="M1.5 1 C8 2 15 6 12 12 C9 16 3 10 1.5 3 Z" />
        </g>
        <path className="to-top__body" d="M0 -6 C1.4 -6 1.4 10 0 12 C-1.4 10 -1.4 -6 0 -6 Z" />
        <path className="to-top__feelers" d="M-0.5 -6 Q-3 -12 -5 -13 M0.5 -6 Q3 -12 5 -13" />
      </svg>
    </button>
  );
}
