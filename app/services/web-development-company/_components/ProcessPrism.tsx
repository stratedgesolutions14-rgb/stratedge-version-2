"use client";

import { useEffect, useRef, useState } from "react";

/** Pinned 3D prism carousel: scrolling turns the prism one face per step. */
export function ProcessPrism({ steps }: { steps: { title: string; body: string }[] }) {
  const sec = useRef<HTMLDivElement>(null);
  const prism = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const el = sec.current;
    const pr = prism.current;
    if (!el || !pr) return;
    let cur = 0, target = 0, anim = 0;
    const read = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / (r.height - window.innerHeight)));
      target = p * (n - 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const tick = () => {
      cur += (target - cur) * 0.1;
      pr.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(-6deg) rotateY(${(-cur * 360) / n}deg)`;
      setActive(Math.round(cur));
      anim = Math.abs(target - cur) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const on = () => {
      read();
      if (!anim) anim = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    on();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(anim);
    };
  }, [n]);

  return (
    <div className="wd-prism" ref={sec} style={{ "--n": String(n), "--rf": (1 / (2 * Math.tan(Math.PI / n))).toFixed(4) } as React.CSSProperties}>
      <div className="wd-prism__sticky">
        <ol className="wd-prism__list">
          {steps.map((s, i) => (
            <li key={s.title} className={i === active ? "is-active" : i < active ? "is-done" : ""}>
              <span className="wd-prism__dot" aria-hidden="true" />
              <span>{s.title}</span>
            </li>
          ))}
          <i className="wd-prism__line" aria-hidden="true" />
        </ol>
        <div className="wd-prism__stage">
          <div className="wd-prism__body" ref={prism}>
            {steps.map((s, i) => (
              <article key={s.title} className={`wd-prism__face ${i === active ? "is-active" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <h3 className="font-heading">{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className="wd-prism__floor" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
