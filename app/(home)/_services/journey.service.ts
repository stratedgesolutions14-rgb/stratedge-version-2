import type { JourneyPoint } from "@/app/(home)/_types/home.types";

/** The route's box, in SVG units; the HTML on it is placed in percent of it. */
export const JOURNEY_W = 1000;
export const JOURNEY_H = 200;

/**
 * The stops on the route to the milestone, evenly spaced left to right and
 * set alternately low and high, the last (the flag) a little above the middle.
 */
export function getJourneyStops(count: number): JourneyPoint[] {
  const inset = 40;
  return Array.from({ length: count }, (_, i) => ({
    x: inset + (i * (JOURNEY_W - inset * 2)) / (count - 1),
    y: i === count - 1 ? 80 : i % 2 === 0 ? 140 : 60,
  }));
}

/**
 * The route through the stops: one smooth curve per leg, leaving each stop
 * level and arriving level, so x only ever grows along it.
 */
export function getJourneyPath(stops: JourneyPoint[]): string {
  return stops
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const prev = stops[i - 1];
      const half = (p.x - prev.x) / 2;
      return `C${prev.x + half} ${prev.y} ${p.x - half} ${p.y} ${p.x} ${p.y}`;
    })
    .join(" ");
}

/**
 * The point on the route at `progress` (0 at the first stop, 1 at the flag),
 * measured along x. Each leg is the curve drawn by getJourneyPath, whose x is
 * a + s(1.5t(1 - t) + t³) and y is y0 + (y1 - y0)(3t² - 2t³); t is found by
 * halving, as x grows steadily with it.
 */
export function getJourneyPoint(stops: JourneyPoint[], progress: number): JourneyPoint {
  const first = stops[0];
  const last = stops[stops.length - 1];
  const x = first.x + Math.min(1, Math.max(0, progress)) * (last.x - first.x);
  const leg = Math.min(stops.length - 2, Math.floor(((x - first.x) / (last.x - first.x)) * (stops.length - 1)));
  const a = stops[leg];
  const b = stops[leg + 1];
  const s = b.x - a.x;
  const target = (x - a.x) / s;

  let lo = 0;
  let hi = 1;
  for (let n = 0; n < 24; n++) {
    const t = (lo + hi) / 2;
    if (1.5 * t * (1 - t) + t * t * t < target) lo = t;
    else hi = t;
  }
  const t = (lo + hi) / 2;
  return { x, y: a.y + (b.y - a.y) * (3 * t * t - 2 * t * t * t) };
}
