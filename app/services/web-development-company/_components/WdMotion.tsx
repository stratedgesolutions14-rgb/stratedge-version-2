"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Page-wide motion layer (no markup):
 *  - [data-reveal]  → gets .is-in when scrolled into view (stagger via --d)
 *  - [data-spot]    → cursor spotlight (--mx / --my)
 *  - [data-tilt]    → 3D tilt toward the cursor
 *  - [data-magnet]  → buttons drift toward the cursor
 *  - [data-process] → scroll progress (--p) + .is-active steps
 *  - [data-velo]    → kinetic text: drifts with scroll, skews with scroll speed
 *  - [data-zoom]    → sticky zoom-to-fullscreen progress (--z)
 *  - smooth inertia scrolling (Lenis) + page progress bar
 */
export function WdMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".wd-page");
    if (!root) return;
    root.classList.add("wd-js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // smooth scrolling
    if (!reduce) {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      let lr = 0;
      const lraf = (time: number) => {
        lenis.raf(time);
        lr = requestAnimationFrame(lraf);
      };
      lr = requestAnimationFrame(lraf);
      // in-page anchors glide too
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const target = document.querySelector(a.getAttribute("href")!);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target as HTMLElement, { offset: -20 });
        }
      };
      root.addEventListener("click", onAnchor);
      cleanups.push(() => {
        cancelAnimationFrame(lr);
        lenis.destroy();
        root.removeEventListener("click", onAnchor);
      });
    }

    // progress bar + kinetic text + zoom
    const bar = root.querySelector<HTMLElement>(".wd-progress");
    const velos = Array.from(root.querySelectorAll<HTMLElement>("[data-velo]"));
    const zooms = Array.from(root.querySelectorAll<HTMLElement>("[data-zoom]"));
    let last = window.scrollY, skew = 0, sraf = 0;
    const frame = () => {
      sraf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--sp", (y / Math.max(1, max)).toFixed(4));
      const v = y - last;
      last = y;
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.2;
      velos.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
        el.style.setProperty("--x", `${((r.top - window.innerHeight) * 0.35).toFixed(1)}px`);
        el.style.setProperty("--skew", `${(-skew).toFixed(2)}deg`);
      });
      zooms.forEach((el) => {
        const r = el.getBoundingClientRect();
        const z = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight * 1.1)));
        el.style.setProperty("--z", z.toFixed(4));
      });
      if (Math.abs(skew) > 0.05) sraf = requestAnimationFrame(frame);
    };
    const onScrollFx = () => (sraf ||= requestAnimationFrame(frame));
    window.addEventListener("scroll", onScrollFx, { passive: true });
    frame();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScrollFx);
      cancelAnimationFrame(sraf);
    });

    // reveal
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    if (fine && !reduce) {
      // spotlight
      root.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
        const on = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          // Measured in zoomed pixels on big screens (--page-zoom); set in CSS pixels.
          const zoom = el.offsetWidth > 0 ? b.width / el.offsetWidth : 1;
          el.style.setProperty("--mx", `${(e.clientX - b.left) / zoom}px`);
          el.style.setProperty("--my", `${(e.clientY - b.top) / zoom}px`);
        };
        el.addEventListener("pointermove", on);
        cleanups.push(() => el.removeEventListener("pointermove", on));
      });
      // tilt
      root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = Number(el.dataset.tilt) || 8;
        const on = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - 0.5;
          const y = (e.clientY - b.top) / b.height - 0.5;
          el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
          el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
          el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
        };
        const off = () => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        };
        el.addEventListener("pointermove", on);
        el.addEventListener("pointerleave", off);
        cleanups.push(() => {
          el.removeEventListener("pointermove", on);
          el.removeEventListener("pointerleave", off);
        });
      });
      // magnetic
      root.querySelectorAll<HTMLElement>("[data-magnet]").forEach((el) => {
        const on = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          el.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.18}px ${(e.clientY - b.top - b.height / 2) * 0.25}px`;
        };
        const off = () => (el.style.translate = "0 0");
        el.addEventListener("pointermove", on);
        el.addEventListener("pointerleave", off);
        cleanups.push(() => {
          el.removeEventListener("pointermove", on);
          el.removeEventListener("pointerleave", off);
        });
      });
    }

    // process timeline
    const proc = root.querySelector<HTMLElement>("[data-process]");
    if (proc) {
      const steps = Array.from(proc.querySelectorAll<HTMLElement>("[data-step]"));
      let raf = 0;
      const update = () => {
        raf = 0;
        const b = proc.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(0, Math.min(1, (vh * 0.7 - b.top) / (b.height * 0.85)));
        proc.style.setProperty("--p", p.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle("is-active", p >= (i + 0.35) / steps.length || p >= 0.999));
      };
      const onScroll = () => (raf ||= requestAnimationFrame(update));
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(raf);
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
