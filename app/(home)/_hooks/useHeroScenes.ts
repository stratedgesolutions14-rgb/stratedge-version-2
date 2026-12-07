import { useEffect, type RefObject } from "react";

/** 0 before `from`, 1 after `to`, and a straight line between. */
const segment = (p: number, from: number, to: number) => Math.min(Math.max((p - from) / (to - from), 0), 1);

/** Where the scenes change, as fractions of the hero's scroll length. */
const SCENE_STARTS = [0, 0.36];
/** Scroll here to show the last scene fully (its links included). */
const LAST_SCENE_AT = 0.9;

/**
 * Drives the pinned hero. While its sticky frame is held on screen, scrolling
 * moves `--p` from 0 to 1 and sets the timings each scene animates from:
 * the headline flies back, the story comes forward, its lead lights up word
 * by word, then the closing text and links arrive. `data-scene` names the current
 * scene. Keyboard focus on a hidden link scrolls to the scene that shows it.
 * CSS only pins the hero when motion is allowed, so this is skipped otherwise.
 */
export function useHeroScenes(heroRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scrollLength = () => hero.offsetHeight - window.innerHeight;

    let frame = 0;
    const update = () => {
      frame = 0;
      const length = scrollLength();
      const p = length > 0 ? segment(-hero.getBoundingClientRect().top / length, 0, 1) : 0;
      const vars: Record<string, number> = {
        "--p": p,
        "--title-out": segment(p, 0.04, 0.34),
        "--st-in": segment(p, 0.26, 0.46),
        "--st-words": segment(p, 0.36, 0.74),
        "--cta-in": segment(p, 0.68, 0.86),
      };
      for (const [name, value] of Object.entries(vars)) hero.style.setProperty(name, value.toFixed(4));
      const scene = SCENE_STARTS.filter((start) => p >= start).length - 1;
      hero.dataset.scene = String(scene);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onFocusIn = (e: FocusEvent) => {
      const scene = (e.target as Element).closest<HTMLElement>("[data-hero-scene]");
      if (scene?.dataset.heroScene !== "1" || hero.dataset.scene === "1") return;
      const top = hero.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + scrollLength() * LAST_SCENE_AT, behavior: "instant" });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    hero.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      hero.removeEventListener("focusin", onFocusIn);
    };
  }, [heroRef]);
}
