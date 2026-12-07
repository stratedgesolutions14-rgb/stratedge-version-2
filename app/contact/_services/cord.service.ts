import type { CordPaths, CordPoint } from "@/app/contact/_types/contact.types";

/**
 * The coiled cord the handset hangs from, in HangingPhone's 300 × 560
 * drawing. It runs from a point above the top of the hero down to the
 * handset. A real cord has a set number of coils, so stretching it spreads
 * them out; when it is slack it bows to one side.
 */

/** Where the cord comes in, just above the top edge of the drawing. */
export const CORD_ANCHOR: CordPoint = [150, -12];
/** The cord's length at rest: how far below the anchor the handset hangs. */
export const CORD_REST = 140;

const COIL_RADIUS = 7.5;
/** How far the near side of a coil sits below the far side, so it looks round. */
const COIL_TILT = 3.5;
const REST_PITCH = 6;
const COILS = Math.round(CORD_REST / REST_PITCH);
const STEPS_PER_COIL = 18;
const SAMPLES = 240;

const round = (n: number) => Math.round(n * 10) / 10;

/** The centre line from anchor to `end`, bowed sideways by any slack. */
function sample(end: CordPoint) {
  const [ax, ay] = CORD_ANCHOR;
  const [ex, ey] = end;
  const length = Math.hypot(ex - ax, ey - ay) || 1;
  const bow = Math.max(0, CORD_REST - length) * 0.55;
  // Perpendicular to the straight line, bowing to the right.
  const nx = -(ey - ay) / length;
  const ny = (ex - ax) / length;
  const cx = (ax + ex) / 2 - nx * bow;
  const cy = (ay + ey) / 2 - ny * bow;

  const points: CordPoint[] = [];
  const distance: number[] = [0];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const u = i / SAMPLES;
    const m = 1 - u;
    points.push([m * m * ax + 2 * m * u * cx + u * u * ex, m * m * ay + 2 * m * u * cy + u * u * ey]);
    if (i > 0) {
      const [px, py] = points[i - 1];
      distance.push(distance[i - 1] + Math.hypot(points[i][0] - px, points[i][1] - py));
    }
  }
  return { points, distance, total: distance[SAMPLES] };
}

/**
 * The cord as a helix wound along its centre line, ending at `end`. The
 * strands facing us go in `front`, the ones behind in `back`, so it reads as
 * round.
 */
export function getCordPaths(end: CordPoint): CordPaths {
  const { points, distance, total } = sample(end);

  let i = 1;
  const along = (s: number) => {
    while (i < SAMPLES && distance[i] < s) i += 1;
    const [px, py] = points[i - 1];
    const dx = points[i][0] - px;
    const dy = points[i][1] - py;
    const step = Math.hypot(dx, dy) || 1;
    const f = (s - distance[i - 1]) / step;
    return { x: px + dx * f, y: py + dy * f, tx: dx / step, ty: dy / step };
  };

  const steps = COILS * STEPS_PER_COIL;
  let front = "";
  let back = "";
  let previous = "";
  let wasFront = false;

  for (let k = 0; k <= steps; k += 1) {
    const turn = (k / STEPS_PER_COIL) * 2 * Math.PI;
    const centre = along((k / steps) * total);
    const out = COIL_RADIUS * Math.sin(turn);
    const down = COIL_TILT * Math.cos(turn);
    const x = centre.x - centre.ty * out + centre.tx * down;
    const y = centre.y + centre.tx * out + centre.ty * down;
    const point = `${round(x)} ${round(y)}`;
    const isFront = Math.cos(turn - Math.PI / STEPS_PER_COIL) > 0;
    if (k > 0) {
      const segment = k > 1 && wasFront === isFront ? ` L${point}` : ` M${previous} L${point}`;
      if (isFront) front += segment;
      else back += segment;
    }
    previous = point;
    wasFront = isFront;
  }

  return { front: front.trim(), back: back.trim() };
}
