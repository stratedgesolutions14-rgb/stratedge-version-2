"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useHeroBuild } from "@/app/(home)/_hooks/useHeroBuild";
import { BUILD_SCENES } from "@/app/(home)/_services/heroBuild.service";
import type { HomeHero } from "@/app/(home)/_types/home.types";

/**
 * The hero's right side, acting out "From Imagination to Implementation": a
 * floating panel sketches each service as a blueprint, then a beam of light
 * builds it for real (useHeroBuild). The caption names the service and which
 * half of the headline it is in. Drag to move the beam; click for the next.
 * Decorative: the services are listed in full further down the page.
 */
export function HeroBuild({ services }: { services: HomeHero["builds"] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shown, setShown] = useState({ index: 0, built: false });

  const scenes = useMemo(() => services.map((service) => Math.max(0, BUILD_SCENES.indexOf(service.icon))), [services]);
  const onChange = useCallback((index: number, built: boolean) => setShown({ index, built }), []);
  useHeroBuild(stageRef, canvasRef, scenes, onChange);

  const current = services[shown.index];
  const count = String(services.length).padStart(2, "0");

  return (
    <div className="build" aria-hidden="true">
      <div ref={stageRef} className="build__stage">
        <span className="build__shadow" />
        <canvas ref={canvasRef} className="build__canvas" />
      </div>
      <p className="build__caption">
        <span className="build__count">
          {String(shown.index + 1).padStart(2, "0")} / {count}
        </span>
        <span key={current?.title} className="build__title">
          {current?.title}
        </span>
        <span className="build__state" data-built={shown.built ? "" : undefined}>
          {shown.built ? "Implementation" : "Imagination"}
        </span>
      </p>
    </div>
  );
}
