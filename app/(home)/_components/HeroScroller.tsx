"use client";

import { useRef, type ReactNode } from "react";
import { useHeroScenes } from "@/app/(home)/_hooks/useHeroScenes";

/** The hero's outer section: tall, so scrolling through it plays the scenes. */
export function HeroScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useHeroScenes(ref);
  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title" data-perch="hero" data-scene="0">
      {children}
    </section>
  );
}
