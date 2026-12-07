"use client";

import { useRef, type ReactNode } from "react";
import { useUnfold } from "@/app/(home)/_hooks/useUnfold";

type UnfoldSectionProps = {
  className: string;
  labelledBy: string;
  children: ReactNode;
};

/** A section that sets `--open` and `--read` as it scrolls into view (see useUnfold). */
export function UnfoldSection({ className, labelledBy, children }: UnfoldSectionProps) {
  const ref = useRef<HTMLElement>(null);
  useUnfold(ref);
  return (
    <section ref={ref} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
