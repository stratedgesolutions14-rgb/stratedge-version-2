"use client";

import { useRef } from "react";
import { useButterflyScene } from "@/app/(home)/_hooks/useButterflyScene";

/** The fixed, see-through canvas the butterfly flies on. Decorative only. */
export function ButterflyLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useButterflyScene(canvasRef);
  return <canvas ref={canvasRef} className="butterfly-layer" aria-hidden="true" />;
}
