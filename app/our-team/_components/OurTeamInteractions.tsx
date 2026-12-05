"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement interactions for the Our Team page:
 * - [data-reveal]   → fades/slides in when scrolled into view
 * - [data-count]    → counts up from 0 when visible
 * - [data-magnetic] → element is pulled toward the cursor
 */
export function OurTeamInteractions() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".tw-page");
    if (!root) return;
    root.classList.add("tw-js");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    // Reveal
    const revealEls = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }),
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // Count-up
    const counters = root.querySelectorAll<HTMLElement>("[data-count]");
    if (!reduce && "IntersectionObserver" in window) {
      const frames: number[] = [];
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            const el = entry.target as HTMLElement;
            const target = Number(el.dataset.count) || 0;
            const pad = Number(el.dataset.pad) || 0;
            const t0 = performance.now();
            const dur = 1400;
            const step = (now: number) => {
              const p = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 4);
              el.textContent = String(Math.round(target * eased)).padStart(pad, "0");
              if (p < 1) frames.push(requestAnimationFrame(step));
            };
            frames.push(requestAnimationFrame(step));
          }),
        { threshold: 0.6 },
      );
      counters.forEach((el) => io.observe(el));
      cleanups.push(() => {
        io.disconnect();
        frames.forEach(cancelAnimationFrame);
      });
    }

    // Magnetic
    if (!reduce && fine) {
      root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const zone = el.parentElement ?? el;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.translate = `${dx * 0.3}px ${dy * 0.3}px`;
        };
        const onLeave = () => {
          el.style.translate = "0 0";
        };
        zone.addEventListener("pointermove", onMove);
        zone.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          zone.removeEventListener("pointermove", onMove);
          zone.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
