"use client";

import { useOffscreenPause } from "@/hooks/useOffscreenPause";

/** Pauses the animations of every section that is out of view. Renders nothing. */
export function OffscreenPauser() {
  useOffscreenPause();
  return null;
}
