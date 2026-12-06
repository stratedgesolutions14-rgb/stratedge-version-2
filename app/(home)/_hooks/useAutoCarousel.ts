import { useCallback, useEffect, useRef, useState } from "react";
import type { FocusEvent, PointerEvent } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * State for an autoplaying carousel (the hero pairs, the services showcase).
 *
 * There is no timer: the progress bar is a CSS animation whose
 * `animation-play-state` follows `isPlaying`, and the carousel moves on when
 * that animation ends. Pausing for any reason freezes the bar where it is,
 * and nothing runs per frame in JavaScript.
 *
 * Spread `pauseProps` on every part people read or operate (slide text,
 * controls): hovering one, or giving it keyboard focus, pauses autoplay.
 */
export function useAutoCarousel(slideCount: number) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const observeRef = useRef<HTMLElement>(null);

  const [index, setIndex] = useState(0);
  // null until the visitor presses play/pause; then their choice wins.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  // Starts false so the prerendered page never autoplays before the observer reports.
  const [isOnScreen, setIsOnScreen] = useState(false);

  // Reduced motion turns autoplay off until the visitor presses play.
  const isPaused = userPaused ?? prefersReducedMotion;
  const isPlaying = !isPaused && !isHovered && !hasKeyboardFocus && isOnScreen;

  useEffect(() => {
    const element = observeRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (next: number) => setIndex(((next % slideCount) + slideCount) % slideCount),
    [slideCount],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);
  const togglePaused = useCallback(() => setUserPaused(!isPaused), [isPaused]);

  const pauseProps = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") setIsHovered(true);
    },
    onPointerLeave: () => setIsHovered(false),
    // Only keyboard focus pauses; a mouse click on "next" should not stop autoplay for good.
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (event.target.matches(":focus-visible")) setHasKeyboardFocus(true);
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setHasKeyboardFocus(false);
      }
    },
  };

  return {
    index,
    isPaused,
    isPlaying,
    isOnScreen,
    goTo,
    next,
    previous,
    togglePaused,
    observeRef,
    pauseProps,
  };
}
