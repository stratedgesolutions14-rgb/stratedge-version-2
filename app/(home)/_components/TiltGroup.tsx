"use client";

import { useRef, type ReactNode } from "react";
import { usePointerTilt } from "@/app/(home)/_hooks/usePointerTilt";

type TiltGroupProps = {
  /** Which elements inside tilt toward the pointer. */
  selector: string;
  maxDeg?: number;
  className?: string;
  children: ReactNode;
};

/** A wrapper that makes the matching elements inside it tilt toward the pointer. */
export function TiltGroup({ selector, maxDeg, className, children }: TiltGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerTilt(ref, selector, maxDeg);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
