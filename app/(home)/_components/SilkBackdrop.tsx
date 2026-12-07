"use client";

import { useRef } from "react";
import { useSilkBackdrop } from "@/app/(home)/_hooks/useSilkBackdrop";

/** The hero's backdrop: a sheet of brand-coloured silk, folding slowly. Decorative. */
export function SilkBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useSilkBackdrop(canvasRef);
  return <canvas ref={canvasRef} className="hero__silk" aria-hidden="true" />;
}
