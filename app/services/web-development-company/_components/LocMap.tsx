"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, MapPin } from "lucide-react";

/* ---------- geography ---------- */
const LAT: [number, number] = [7.85, 13.75];
const LON: [number, number] = [75.7, 80.6];
const proj = (lon: number, lat: number): [number, number] => [((lon - LON[0]) / (LON[1] - LON[0])) * 100, ((LAT[1] - lat) / (LAT[1] - LAT[0])) * 100];

/** Simplified Tamil Nadu outline (lon, lat), clockwise from the north coast. */
const TN: [number, number][] = [
  [80.33, 13.55], [80.3, 13.08], [80.22, 12.6], [79.95, 12.2], [79.85, 11.95], [79.8, 11.45], [79.86, 10.78], [79.87, 10.3],
  [79.55, 10.28], [79.3, 10.15], [79.05, 9.85], [78.95, 9.55], [79.3, 9.32], [79.45, 9.2], [79.05, 9.2], [78.6, 9.05],
  [78.25, 8.9], [78.15, 8.7], [78.05, 8.4], [77.78, 8.18], [77.54, 8.08], [77.3, 8.2], [77.15, 8.42], [77.28, 8.8],
  [77.2, 9.3], [77.15, 9.62], [77.25, 10.05], [77.2, 10.32], [76.9, 10.45], [76.75, 10.78], [76.68, 11.1], [76.45, 11.42],
  [76.62, 11.62], [76.95, 11.82], [77.42, 11.82], [77.7, 12.02], [77.55, 12.42], [77.82, 12.85], [78.2, 12.62], [78.45, 12.88],
  [78.62, 12.75], [79.1, 13.02], [79.25, 13.38], [79.62, 13.58],
];
/** Southern Kerala strip so Trivandrum has a home. */
const KL: [number, number][] = [
  [77.15, 8.42], [77.28, 8.8], [77.2, 9.3], [77.15, 9.62], [77.25, 10.05], [77.2, 10.32], [76.9, 10.45], [76.75, 10.78],
  [76.68, 11.1], [76.45, 11.42], [75.85, 11.45], [75.98, 11.0], [76.2, 10.05], [76.38, 9.35], [76.6, 8.9], [76.95, 8.52],
];
const path = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => proj(lo, la).map((v) => v.toFixed(2)).join(" ")).join(" L") + " Z";
const TN_D = path(TN);
const KL_D = path(KL);

const COORDS: Record<string, [number, number]> = {
  chennai: [13.08, 80.27], coimbatore: [11.02, 76.96], erode: [11.34, 77.72], karur: [10.96, 78.08], madurai: [9.93, 78.12],
  nagercoil: [8.18, 77.41], salem: [11.66, 78.15], thoothukudi: [8.76, 78.13], tuticorin: [8.76, 78.13], tirunelveli: [8.71, 77.76],
  tirupur: [11.11, 77.34], tiruppur: [11.11, 77.34], trichy: [10.79, 78.7], tiruchirappalli: [10.79, 78.7], trivandrum: [8.52, 76.94],
  thiruvananthapuram: [8.52, 76.94], vellore: [12.92, 79.13], pondicherry: [11.94, 79.81], puducherry: [11.94, 79.81], hosur: [12.74, 77.83],
  dindigul: [10.36, 77.98], thanjavur: [10.79, 79.14], kanchipuram: [12.83, 79.7], kumbakonam: [10.96, 79.38], ooty: [11.41, 76.7],
};
function place(name: string, i: number): [number, number] {
  const c = COORDS[name.toLowerCase().replace(/[^a-z]/g, "")];
  return c ? proj(c[1], c[0]) : [72 + (i % 2) * 8, 30 + ((i * 11) % 40)];
}

const LAYERS = 14;

/** Extruded 3D Tamil Nadu map + a rolling 3D city wheel, kept in sync. */
export function LocMap({ items, base }: { items: { name: string; slug: string }[]; base: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const hold = useRef(false);
  const n = items.length;

  const placed = items.map((o, i) => ({ ...o, p: place(o.name, i) }));
  const pts = placed.map((o, i) => ({ ...o, lv: placed.slice(0, i).filter((q) => Math.hypot(q.p[0] - o.p[0], q.p[1] - o.p[1]) < 12).length % 3 }));
  const hubIdx = Math.max(0, pts.findIndex((o) => o.name.toLowerCase().startsWith("coimbatore")));
  const hub = pts[hubIdx];

  const go = useCallback(
    (i: number) => {
      const k = ((i % n) + n) % n;
      activeRef.current = k;
      setActive(k);
    },
    [n],
  );

  // board tilt + wheel physics
  useEffect(() => {
    const el = wrap.current;
    const wh = wheel.current;
    if (!el || !wh) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(wh.querySelectorAll<HTMLElement>(".wd-wheel__card"));
    const step = 360 / Math.max(n, 8);
    const t0 = performance.now();
    let ctx = 0, ctz = 0, raf = 0, visible = false, hx = 0, hy = 0, pos = 0, lastAuto = performance.now();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) el.classList.add("is-in");
    }, { threshold: 0.2 });
    io.observe(el);
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      hx = (e.clientX - b.left) / b.width - 0.5;
      hy = (e.clientY - b.top) / b.height - 0.5;
    };
    const leave = () => {
      hx = 0;
      hy = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    // wheel: scroll / drag to roll
    let dragY = 0, dragging = false, acc = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      acc += e.deltaY;
      if (Math.abs(acc) > 60) {
        go(activeRef.current + Math.sign(acc));
        acc = 0;
        lastAuto = performance.now();
      }
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      dragY = e.clientY;
    };
    const drag = (e: PointerEvent) => {
      if (!dragging) return;
      if (Math.abs(e.clientY - dragY) > 50) {
        go(activeRef.current + (e.clientY < dragY ? 1 : -1));
        dragY = e.clientY;
        lastAuto = performance.now();
      }
    };
    const up = () => (dragging = false);
    wh.addEventListener("wheel", onWheel, { passive: false });
    wh.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", drag);
    window.addEventListener("pointerup", up);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = (now - t0) / 1000;
      const r = el.getBoundingClientRect();
      const lift = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight * 0.8)));
      const tx = 8 + lift * 40 - hy * 8 + (reduce ? 0 : Math.sin(t * 0.5) * 2);
      const tz = -10 + hx * 12 + (reduce ? 0 : Math.sin(t * 0.35) * 3);
      ctx += (tx - ctx) * 0.08;
      ctz += (tz - ctz) * 0.08;
      el.style.setProperty("--tx", `${ctx.toFixed(2)}deg`);
      el.style.setProperty("--tz", `${ctz.toFixed(2)}deg`);

      // auto-advance the wheel
      if (!reduce && !hold.current && !dragging && now - lastAuto > 2600) {
        go(activeRef.current + 1);
        lastAuto = now;
      }
      // shortest-path smoothing toward the active index
      let target = activeRef.current;
      while (target - pos > n / 2) target -= n;
      while (pos - target > n / 2) target += n;
      pos += (target - pos) * 0.12;
      cards.forEach((c, i) => {
        let d = i - pos;
        d = ((d % n) + n + n / 2) % n - n / 2; // wrap to -n/2..n/2
        const ang = d * step;
        const vis = Math.abs(ang) < 95;
        c.style.transform = `translateY(-50%) rotateX(${(-ang).toFixed(2)}deg) translateZ(var(--wr))`;
        c.style.opacity = vis ? (1 - Math.min(1, Math.abs(d) / 3.2) * 0.85).toFixed(3) : "0";
        c.style.pointerEvents = vis && Math.abs(d) < 2.5 ? "auto" : "none";
        c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      });
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      wh.removeEventListener("wheel", onWheel);
      wh.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", up);
    };
  }, [n, go]);

  return (
    <div className="wd-map" ref={wrap}>
      {/* ---------- 3D Tamil Nadu ---------- */}
      <div className="wd-map__stage" aria-hidden="true">
        <div className="wd-map__board">
          {Array.from({ length: LAYERS }).map((_, k) => (
            <svg key={k} className="wd-map__slab" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ "--k": k, "--n": LAYERS } as React.CSSProperties}>
              <path d={KL_D} className="wd-map__kl" />
              <path d={TN_D} className="wd-map__tn" />
            </svg>
          ))}
          <svg className="wd-map__top" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wd-tn-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2b1a6b" />
                <stop offset=".55" stopColor="#1a1250" />
                <stop offset="1" stopColor="#3a1450" />
              </linearGradient>
              <linearGradient id="wd-scan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="rgba(56,214,255,0)" />
                <stop offset=".5" stopColor="rgba(56,214,255,.22)" />
                <stop offset="1" stopColor="rgba(56,214,255,0)" />
              </linearGradient>
              <pattern id="wd-tn-dots" width="2.2" height="2.2" patternUnits="userSpaceOnUse">
                <circle cx="1.1" cy="1.1" r=".28" fill="rgba(199,140,250,.45)" />
              </pattern>
              <clipPath id="wd-tn-clip">
                <path d={TN_D} />
              </clipPath>
            </defs>
            <path d={KL_D} className="wd-map__kl-top" />
            <path d={TN_D} fill="url(#wd-tn-fill)" />
            <path d={TN_D} fill="url(#wd-tn-dots)" />
            <g clipPath="url(#wd-tn-clip)">
              <rect className="wd-map__scan" x="0" y="-22" width="100" height="22" fill="url(#wd-scan)" />
            </g>
            <path d={TN_D} className="wd-map__edge" pathLength={100} />
            {hub &&
              pts.map((o, i) => {
                if (i === hubIdx) return null;
                const [x1, y1] = hub.p;
                const [x2, y2] = o.p;
                const mx = (x1 + x2) / 2 + (y2 - y1) * 0.22;
                const my = (y1 + y2) / 2 - (x2 - x1) * 0.22;
                return <path key={o.slug} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} className={`wd-map__arc ${i === active ? "is-hot" : ""}`} style={{ "--i": i } as React.CSSProperties} />;
              })}
          </svg>
          {pts.map((o, i) => (
            <Link
              key={o.slug}
              href={`${base}/${o.slug}`}
              tabIndex={-1}
              className={`wd-map__pin ${i === hubIdx ? "is-hub" : ""} ${i === active ? "is-hot" : ""}`}
              style={{ left: `${o.p[0]}%`, top: `${o.p[1]}%`, "--i": i, "--lv": o.lv } as React.CSSProperties}
              onPointerEnter={() => {
                hold.current = true;
                go(i);
              }}
              onPointerLeave={() => (hold.current = false)}
            >
              <span className="wd-map__ring" />
              <span className="wd-map__stand">
                <span className="wd-map__label">{o.name}</span>
                <span className="wd-map__beam" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ---------- rolling 3D city wheel ---------- */}
      <div className="wd-wheel" onPointerEnter={() => (hold.current = true)} onPointerLeave={() => (hold.current = false)}>
        <button type="button" className="wd-wheel__nav" aria-label="Previous city" onClick={() => go(active - 1)}>
          <ChevronUp aria-hidden />
        </button>
        <div className="wd-wheel__drum" ref={wheel} style={{ "--wr": `${Math.round(92 / (2 * Math.tan(Math.PI / Math.max(n, 8))))}px` } as React.CSSProperties}>
          <span className="wd-wheel__lens" aria-hidden="true" />
          {pts.map((o, i) => (
            <Link
              key={o.slug}
              href={`${base}/${o.slug}`}
              className={`wd-wheel__card ${i === active ? "is-active" : ""}`}
              onClick={(e) => {
                if (i !== active) {
                  e.preventDefault();
                  go(i);
                }
              }}
              onFocus={() => go(i)}
              draggable={false}
            >
              <span className="wd-wheel__pin">
                <MapPin aria-hidden />
              </span>
              <span className="wd-wheel__name font-heading">{o.name}</span>
              <span className="wd-wheel__go">
                <ArrowUpRight aria-hidden />
              </span>
            </Link>
          ))}
        </div>
        <button type="button" className="wd-wheel__nav" aria-label="Next city" onClick={() => go(active + 1)}>
          <ChevronDown aria-hidden />
        </button>
      </div>
    </div>
  );
}
