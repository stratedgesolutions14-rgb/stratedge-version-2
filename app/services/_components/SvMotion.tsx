"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Page-wide motion layer for the service landing pages (renders nothing):
 *  [data-reveal] reveal on view · [data-tilt] 3D cursor tilt · [data-magnet] magnetic buttons
 *  [data-velo] kinetic text (scroll drift + speed skew) · [data-zoom] sticky zoom (--z)
 *  [data-scrub] word-by-word colour fill while scrolling (--s on each word)
 *  smooth inertia scrolling + page progress bar
 */
export function SvMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".sv-page");
    if (!root) return;
    root.classList.add("sv-js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    if (!reduce) {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      let lr = 0;
      const lraf = (time: number) => {
        lenis.raf(time);
        lr = requestAnimationFrame(lraf);
      };
      lr = requestAnimationFrame(lraf);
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

    const bar = root.querySelector<HTMLElement>(".sv-progress");
    const velos = Array.from(root.querySelectorAll<HTMLElement>("[data-velo]"));
    const zooms = Array.from(root.querySelectorAll<HTMLElement>("[data-zoom]"));
    const scrubs = Array.from(root.querySelectorAll<HTMLElement>("[data-scrub]")).map((el) => ({ el, words: Array.from(el.querySelectorAll<HTMLElement>(".sv-sw")) }));
    let last = window.scrollY, skew = 0, raf = 0;
    const frame = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      bar?.style.setProperty("--sp", (y / Math.max(1, max)).toFixed(4));
      const v = y - last;
      last = y;
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.2;
      velos.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        el.style.setProperty("--x", `${((r.top - vh) * 0.35).toFixed(1)}px`);
        el.style.setProperty("--skew", `${(-skew).toFixed(2)}deg`);
      });
      zooms.forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--z", Math.max(0, Math.min(1, (vh - r.top) / (vh * 1.1))).toFixed(4));
      });
      scrubs.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const n = words.length;
        words.forEach((w, i) => w.style.setProperty("--s", Math.max(0, Math.min(1, p * n * 1.15 - i)).toFixed(3)));
      });
      if (Math.abs(skew) > 0.05) raf = requestAnimationFrame(frame);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(frame));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    });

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
      root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = Number(el.dataset.tilt) || 10;
        const on = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - 0.5;
          const y = (e.clientY - b.top) / b.height - 0.5;
          el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
          el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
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

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
