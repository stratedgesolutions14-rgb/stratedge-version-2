"use client";

import { useRevealOnScroll } from "@/app/(home)/_hooks/useRevealOnScroll";

/** Starts the scroll reveals for the home page. Renders nothing. */
export function RevealObserver() {
  useRevealOnScroll();
  return null;
}
