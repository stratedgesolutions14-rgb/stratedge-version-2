"use client";

import { useEffect, useRef } from "react";

const colors = ["#fb315c", "#38d6ff", "#ffc857", "#c78cfa"];

/** A draggable 3D sphere of technology tags, coloured by stack group. */
export function TechGlobe({ groups }: { groups: { label: string; items: string[] }[] }) {
  const box = useRef<HTMLDivElement>(null);
  const tags = groups.flatMap((g, gi) => g.items.map((name) => ({ name, gi })));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>(".wd-globe__tag"));
    const n = nodes.length;
    // fibonacci sphere
    const pts = nodes.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0.3, ay = 0, vx = 0, vy = reduce ? 0 : 0.004, drag = false, lx = 0, ly = 0, raf = 0, visible = true, lastScroll = window.scrollY;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const down = (e: PointerEvent) => {
      drag = true;
      lx = e.clientX;
      ly = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vy = (e.clientX - lx) * 0.004;
      vx = -(e.clientY - ly) * 0.004;
      lx = e.clientX;
      ly = e.clientY;
    };
    const up = () => (drag = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const R = el.clientWidth * 0.38;
      const sv = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!drag) {
        vy += ((reduce ? 0 : 0.004) - vy) * 0.03 + sv * 0.00008;
        vx += (0 - vx) * 0.03;
      }
      ay += vy;
      ax = Math.max(-1, Math.min(1, ax + vx));
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      pts.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const s = (z2 + 2) / 3; // 0.33..1
        const node = nodes[i];
        node.style.transform = `translate(-50%, -50%) translate3d(${(x1 * R).toFixed(1)}px, ${(y2 * R).toFixed(1)}px, 0) scale(${(0.55 + s * 0.6).toFixed(3)})`;
        node.style.opacity = (0.25 + s * 0.75).toFixed(3);
        node.style.zIndex = String(Math.round(s * 100));
        node.style.filter = s < 0.55 ? `blur(${((0.55 - s) * 4).toFixed(1)}px)` : "";
      });
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="wd-globe-wrap">
      <div className="wd-globe" ref={box}>
        <span className="wd-globe__core" aria-hidden="true" />
        <span className="wd-globe__ring" aria-hidden="true" />
        <span className="wd-globe__ring wd-globe__ring--b" aria-hidden="true" />
        {tags.map((t) => (
          <span key={t.name} className="wd-globe__tag" style={{ "--c": colors[t.gi % colors.length] } as React.CSSProperties}>
            {t.name}
          </span>
        ))}
      </div>
      <ul className="wd-globe__legend">
        {groups.map((g, gi) => (
          <li key={g.label} style={{ "--c": colors[gi % colors.length] } as React.CSSProperties}>
            <strong>{g.label}</strong>
            <span>{g.items.join(", ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
