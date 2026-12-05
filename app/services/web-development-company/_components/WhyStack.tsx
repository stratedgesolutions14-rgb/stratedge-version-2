"use client";

import { useEffect, useRef } from "react";
import { Compass, Gauge, Layers, SearchCheck, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = { responsive: Smartphone, seo: SearchCheck, speed: Gauge, nav: Compass, secure: ShieldCheck, scale: Layers };
const hues = ["#fb315c", "#c78cfa", "#38d6ff", "#ffc857", "#ff7a3d", "#7ef0a6"];

/** A solid, extruded 3D icon: the glyph is stacked in depth so it reads as a real object when it turns. */
export function Icon3D({ icon: Icon, color, depth = 14 }: { icon: LucideIcon; color: string; depth?: number }) {
  return (
    <span className="wd-i3d" style={{ "--c": color } as React.CSSProperties} aria-hidden="true">
      <span className="wd-i3d__spin">
        {Array.from({ length: depth }).map((_, i) => (
          <span key={i} className="wd-i3d__layer" style={{ "--z": i, "--n": depth } as React.CSSProperties}>
            <Icon strokeWidth={2.4} />
          </span>
        ))}
      </span>
    </span>
  );
}

/** Sticky stacking cards — each new card slides over the previous, which sinks back in depth. */
export function WhyStack({ items }: { items: { key: string; title: string; body: string }[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".wd-stack__card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((c, i) => {
        const inner = c.firstElementChild as HTMLElement;
        const next = cards[i + 1];
        if (!next) {
          inner.style.transform = "";
          inner.style.filter = "";
          return;
        }
        const a = c.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const cover = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
        inner.style.transform = `perspective(1400px) translateY(${(-cover * 30).toFixed(1)}px) scale(${(1 - cover * 0.1).toFixed(3)}) rotateX(${(cover * 12).toFixed(2)}deg)`;
        inner.style.filter = `brightness(${(1 - cover * 0.45).toFixed(3)})`;
      });
    };
    const on = () => (raf ||= requestAnimationFrame(update));
    window.addEventListener("scroll", on, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol className="wd-stack" ref={list}>
      {items.map((w, i) => (
        <li key={w.key} className="wd-stack__card" style={{ "--i": i, "--hue": hues[i] } as React.CSSProperties}>
          <div className="wd-stack__inner">
            <div className="wd-stack__copy">
              <h3 className="font-heading">{w.title}</h3>
              <p>{w.body}</p>
            </div>
            <div className="wd-stack__art">
              <span className="wd-stack__halo" />
              <span className="wd-stack__orbit" />
              <Icon3D icon={icons[w.key]} color={hues[i]} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
