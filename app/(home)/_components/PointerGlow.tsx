"use client";

import { useEffect, useRef } from "react";

/**
 * A soft light that follows the pointer across its parent element, easing
 * behind it. Decorative; does nothing on touch screens or with reduced motion.
 */
export function PointerGlow({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const area = glow?.parentElement;
    if (!glow || !area) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      glow.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`;
      glow.style.opacity = "1";
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}
