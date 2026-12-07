import { useRef, type CSSProperties } from "react";
import { useHandsetModel, type HandsetPose } from "@/app/contact/_hooks/useHandsetModel";
import { HANDSET_SIZE, useHangingHandset } from "@/app/contact/_hooks/useHangingHandset";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Where the cups sit in the handset's box, and the waves' radii. */
const WAVE_CUPS = [98, 326];
const WAVE_RADII = [16, 30, 44];

/** An arc opening to the right, `r` from the cup. */
function wavePath(r: number) {
  const dx = (r * Math.cos(0.75)).toFixed(1);
  const dy = (r * Math.sin(0.75)).toFixed(1);
  return `M${dx} ${-dy}A${r} ${r} 0 0 1 ${dx} ${dy}`;
}

/**
 * A glossy 3D telephone handset hanging into the hero on its coiled cord,
 * swaying and turning slowly. Grab it and swing it; it swings back and
 * settles. The cord is drawn in SVG; the handset is rendered in WebGL on a
 * canvas that follows the cord's end. Decorative: the office links do the work.
 */
export function HangingPhone() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const back = useRef<SVGPathElement>(null);
  const front = useRef<SVGPathElement>(null);
  const shine = useRef<SVGPathElement>(null);
  const handset = useRef<SVGGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose = useRef<HandsetPose>({ spin: 0 });
  const { handsetProps } = useHangingHandset({ svg, back, front, shine, handset, canvas, pose }, prefersReducedMotion);
  useHandsetModel(canvas, pose, prefersReducedMotion);

  return (
    <>
      <svg ref={svg} className="ct-hang__art" viewBox="0 0 300 560" aria-hidden="true" focusable="false">
        <path ref={back} className="ct-cord__back" />
        <path ref={front} className="ct-cord__front" />
        <path ref={shine} className="ct-cord__shine" />
        {/* Where the handset can be grabbed; it follows the cord's end. */}
        <g ref={handset}>
          <rect
            className="ct-handset"
            x={-HANDSET_SIZE.width / 2}
            y={0}
            width={HANDSET_SIZE.width}
            height={HANDSET_SIZE.height}
            rx={40}
            {...handsetProps}
          />
          {/* Sound waves off both cups, shown while an office is "ringing". */}
          {WAVE_CUPS.map((y) => (
            <g key={y} className="ct-waves" transform={`translate(58 ${y})`}>
              {WAVE_RADII.map((r) => (
                <path key={r} d={wavePath(r)} style={{ "--r": r } as CSSProperties} />
              ))}
            </g>
          ))}
        </g>
      </svg>
      <canvas ref={canvas} className="ct-hang__model" aria-hidden="true" />
    </>
  );
}
