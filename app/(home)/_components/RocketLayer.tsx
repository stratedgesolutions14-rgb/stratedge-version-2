"use client";

import { useRef } from "react";
import { useRocketScene } from "@/app/(home)/_hooks/useRocketScene";

/** The fixed, see-through canvas the rocket flies on. Decorative only. */
export function RocketLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useRocketScene(canvasRef);
  return <canvas ref={canvasRef} className="rocket-layer" aria-hidden="true" />;
}
