"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Item, SceneKind } from "@/types/servicePage.types";
import { brandOf, brandSvg } from "@/services/brandLogos.service";
import { benefitIcon, industryIcon, serviceIcon, stepIcon, tierIcon, whyIcon } from "@/app/services/_services/icons.service";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const hues = ["#fb315c", "#c78cfa", "#38d6ff", "#ffc857", "#ff7a3d", "#7ef0a6", "#2f7cf6", "#e86bd0"];
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** Solid extruded icon — the glyph is stacked in depth so it reads as a real object when it turns. */
function Icon3D({ icon: Icon, color, depth = 12, size = "5rem" }: { icon: React.ComponentType<{ strokeWidth?: number }>; color: string; depth?: number; size?: string }) {
  return (
    <span className="sv-i3d" style={css({ "--c": color, "--size": size })} aria-hidden="true">
      <span className="sv-i3d__spin">
        {Array.from({ length: depth }).map((_, i) => (
          <span key={i} className="sv-i3d__layer" style={css({ "--z": i, "--n": depth })}>
            <Icon strokeWidth={2.4} />
          </span>
        ))}
      </span>
    </span>
  );
}

/* ───────────── SERVICES: 3D flip cards dealt onto the table ───────────── */
export function FlipGrid({ items, kind }: { items: Item[]; kind: SceneKind }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  return (
    <ul className="sv-flip">
      {items.map((it, i) => {
        const Icon = serviceIcon(kind, i);
        const on = flipped === i;
        return (
          <li key={it.title} className="sv-flip__slot" data-reveal style={css({ "--d": `${(i % 4) * 110}ms`, "--hue": hues[i % hues.length], "--k": i })}>
            <button
              type="button"
              className={`sv-flip__card ${on ? "is-flipped" : ""}`}
              aria-pressed={on}
              onClick={() => setFlipped(on ? null : i)}
            >
              <span className="sv-flip__face sv-flip__front">
                <Icon3D icon={Icon} color={hues[i % hues.length]} />
                <span className="sv-flip__title font-heading">{it.title}</span>
              </span>
              <span className="sv-flip__face sv-flip__back">
                <span className="sv-flip__title sv-flip__title--sm font-heading">{it.title}</span>
                <span className="sv-flip__body">{it.body}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── BENEFITS: expanding panel wall — one panel opens wide, auto-advancing ───────────── */
export function PanelWall({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const paused = useRef(false);
  const wall = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const n = items.length;

  useEffect(() => {
    if (reduce) return;
    let visible = false;
    const el = wall.current;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (!visible || paused.current || document.hidden) return;
      setActive((v) => (v + 1) % n);
      setCycle((c) => c + 1);
    }, 4200);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [n, reduce]);

  // cursor spotlight across the whole wall
  useEffect(() => {
    const el = wall.current;
    if (!el || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      // Measured in zoomed pixels on big screens (--page-zoom); set in CSS pixels.
      const zoom = el.offsetWidth > 0 ? b.width / el.offsetWidth : 1;
      el.style.setProperty("--mx", `${(e.clientX - b.left) / zoom}px`);
      el.style.setProperty("--my", `${(e.clientY - b.top) / zoom}px`);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [reduce]);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  return (
    <div
      className="sv-panels"
      ref={wall}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      data-reveal
    >
      {items.map((it, i) => {
        const Icon = benefitIcon(i);
        const on = i === active;
        return (
          <button
            key={it.title}
            type="button"
            className={`sv-panel ${on ? "is-on" : ""}`}
            style={css({ "--hue": hues[i % hues.length], "--i": i })}
            onClick={() => pick(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
            aria-expanded={on}
          >
            <span className="sv-panel__glow" aria-hidden="true" />
            <span className="sv-panel__rail" aria-hidden="true">
              <span className="sv-panel__mini">
                <Icon />
              </span>
              <span className="sv-panel__vt">{it.title}</span>
            </span>
            <span className="sv-panel__open">
              <Icon3D icon={Icon} color={hues[i % hues.length]} depth={12} size="5.5rem" />
              <span className="sv-panel__title font-heading">{it.title}</span>
              <span className="sv-panel__body">{it.body}</span>
            </span>
            {on && !reduce ? <i key={cycle} className="sv-panel__bar" aria-hidden="true" /> : null}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── PROCESS: pinned prism that turns one face per step as you scroll ───────────── */
export function ProcessPrism({ steps }: { steps: Item[] }) {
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
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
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
    <div className="sv-prism" ref={sec} style={css({ "--n": n, "--rf": (1 / (2 * Math.tan(Math.PI / Math.max(3, n)))).toFixed(4) })}>
      <div className="sv-prism__sticky">
        <ol className="sv-prism__list">
          {steps.map((s, i) => (
            <li key={s.title} className={i === active ? "is-active" : i < active ? "is-done" : ""}>
              <span className="sv-prism__dot" aria-hidden="true" />
              <span>{s.title}</span>
            </li>
          ))}
          <i className="sv-prism__line" aria-hidden="true" />
        </ol>
        <div className="sv-prism__stage">
          <div className="sv-prism__body" ref={prism}>
            {steps.map((s, i) => {
              const Icon = stepIcon(i);
              return (
                <article key={s.title} className={`sv-prism__face ${i === active ? "is-active" : ""}`} style={css({ "--i": i })}>
                  <span className="sv-prism__icon">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="font-heading">{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              );
            })}
          </div>
          <div className="sv-prism__floor" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* ───────────── INDUSTRIES: cubes that roll over to reveal the detail ───────────── */
export function CubeRoll({ items }: { items: Item[] }) {
  const [auto, setAuto] = useState(-1);
  const [pinned, setPinned] = useState<number | null>(null);
  const box = useRef<HTMLUListElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const el = box.current;
    if (!el) return;
    let id = 0, vis = false;
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    id = window.setInterval(() => {
      if (vis && !document.hidden) setAuto((a) => (a + 1) % items.length);
    }, 2200);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [items.length, reduce]);

  return (
    <ul className="sv-cubes" ref={box}>
      {items.map((it, i) => {
        const Icon = industryIcon(it.title);
        const on = pinned === null ? auto === i : pinned === i;
        return (
          <li key={it.title} className="sv-cubes__slot" data-reveal style={css({ "--d": `${i * 90}ms`, "--hue": hues[i % hues.length] })}>
            <button
              type="button"
              className={`sv-cube ${on ? "is-rolled" : ""}`}
              aria-pressed={on}
              onClick={() => setPinned(pinned === i ? null : i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPinned(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setPinned(null)}
            >
              <span className="sv-cube__face sv-cube__front">
                <span className="sv-cube__icon">
                  <Icon aria-hidden />
                </span>
                <span className="sv-cube__title font-heading">{it.title}</span>
              </span>
              <span className="sv-cube__face sv-cube__bottom">
                <span className="sv-cube__mini font-heading">{it.title}</span>
                <span className="sv-cube__body">{it.body}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── PLATFORMS (one group): 3D orbiting badges around a detail card ───────────── */
const brand = (title: string) => {
  const t = title.toLowerCase();
  if (t.startsWith("linkedin")) return { g: "in", c: "#0a66c2" };
  if (t.startsWith("facebook")) return { g: "f", c: "#1877f2" };
  if (t.startsWith("instagram")) return { g: "◎", c: "#d6249f" };
  if (t.startsWith("x ")) return { g: "X", c: "#111111" };
  if (t.startsWith("youtube")) return { g: "▶", c: "#ff0000" };
  if (t.startsWith("search")) return { g: "⌕", c: "#2f7cf6" };
  if (t.startsWith("display")) return { g: "▣", c: "#12a37f" };
  if (t.startsWith("lead")) return { g: "★", c: "#9744a6" };
  return { g: "•", c: "#fb315c" };
};

/** Real platform logo when the title names one (LinkedIn, Facebook, Instagram, X, YouTube), else a glyph. */
function Mark({ title, className }: { title: string; className: string }) {
  const logo = brandOf(title);
  if (logo) return <span className={`${className} has-logo`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: brandSvg[logo] }} />;
  return (
    <span className={className} aria-hidden="true">
      {brand(title).g}
    </span>
  );
}

export function PlatformOrbit({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState(0);
  const paused = useRef(false);
  const reduce = usePrefersReducedMotion();
  const n = items.length;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (paused.current || document.hidden) return;
      setActive((a) => (a + 1) % n);
      setTurn((t) => t + 1);
    }, 3600);
    return () => clearInterval(id);
  }, [n, reduce]);

  const pick = (i: number) => {
    setActive(i);
    setTurn((t) => t + 1);
  };
  const cur = items[active];
  const b = brand(cur.title);

  return (
    <div className="sv-orbit" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <div className="sv-orbit__ring" style={css({ "--n": n, "--a": `${(-active * 360) / n}deg` })}>
        {items.map((it, i) => {
          const bb = brand(it.title);
          return (
            <button
              key={it.title}
              type="button"
              className={`sv-orbit__badge ${brandOf(it.title) ? "has-logo" : ""} ${i === active ? "is-on" : ""}`}
              style={css({ "--i": i, "--c": bb.c })}
              onClick={() => pick(i)}
              aria-label={it.title}
              aria-pressed={i === active}
            >
              <Mark title={it.title} className="sv-orbit__mark" />
            </button>
          );
        })}
      </div>
      <div className="sv-orbit__core" aria-live="polite">
        <article key={turn} className="sv-orbit__card" style={css({ "--c": b.c })}>
          <Mark title={cur.title} className="sv-orbit__glyph" />
          <h3 className="font-heading">{cur.title}</h3>
          <p>{cur.body}</p>
        </article>
      </div>
      <ul className="sv-sr">
        {items.map((it) => (
          <li key={it.title}>
            {it.title}: {it.body}
          </li>
        ))}
      </ul>
      <div className="sv-orbit__tabs" role="tablist">
        {items.map((it, i) => (
          <button key={it.title} type="button" role="tab" aria-selected={i === active} className={i === active ? "is-on" : ""} onClick={() => pick(i)}>
            {it.title}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────── PLATFORMS (two groups): a big card that flips between them ───────────── */
export function FlipDuo({ groups }: { groups: { label?: string; items: Item[] }[] }) {
  const [side, setSide] = useState(0);
  const paused = useRef(false);
  const reduce = usePrefersReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!paused.current && !document.hidden) setSide((s) => 1 - s);
    }, 6000);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="sv-duo" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <div className="sv-duo__switch" role="tablist">
        {groups.map((g, i) => (
          <button key={g.label} type="button" role="tab" aria-selected={side === i} className={side === i ? "is-on" : ""} onClick={() => setSide(i)}>
            {g.label}
          </button>
        ))}
        <i style={css({ "--s": side })} aria-hidden="true" />
      </div>
      <div className={`sv-duo__card ${side ? "is-back" : ""}`}>
        {groups.slice(0, 2).map((g, gi) => (
          <div key={g.label} className={`sv-duo__face ${gi ? "sv-duo__face--back" : ""}`} aria-hidden={side !== gi}>
            <h3 className="sv-duo__label font-heading">{g.label}</h3>
            <ul>
              {g.items.map((it, i) => {
                const bb = brand(it.title);
                return (
                  <li key={it.title} style={css({ "--k": i, "--c": bb.c })}>
                    <Mark title={it.title} className="sv-duo__glyph" />
                    <div>
                      <h4 className="font-heading">{it.title}</h4>
                      <p>{it.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── PRICING: coverflow carousel ───────────── */
export function Coverflow({ items }: { items: Item[] }) {
  const [cur, setCur] = useState(0);
  const n = items.length;
  const paused = useRef(false);
  const reduce = usePrefersReducedMotion();
  const start = useRef<number | null>(null);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!paused.current && !document.hidden) setCur((c) => (c + 1) % n);
    }, 3800);
    return () => clearInterval(id);
  }, [n, reduce]);

  return (
    <div
      className="sv-cover"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onPointerDown={(e) => (start.current = e.clientX)}
      onPointerUp={(e) => {
        if (start.current === null) return;
        const dx = e.clientX - start.current;
        start.current = null;
        if (Math.abs(dx) > 40) setCur((c) => (c + (dx < 0 ? 1 : -1) + n) % n);
      }}
    >
      <div className="sv-cover__track">
        {items.map((it, i) => {
          let d = i - cur;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const Icon = tierIcon(i);
          return (
            <article
              key={it.title}
              className={`sv-cover__card ${d === 0 ? "is-on" : ""}`}
              style={css({ "--d": d, "--ad": Math.abs(d), "--hue": hues[i % hues.length] })}
              onClick={() => setCur(i)}
              aria-hidden={d !== 0}
            >
              <span className="sv-cover__icon">
                <Icon aria-hidden />
              </span>
              <h3 className="font-heading">{it.title}</h3>
              <p>{it.body}</p>
            </article>
          );
        })}
      </div>
      <div className="sv-ring__ctrl">
        <button type="button" onClick={() => setCur((c) => (c - 1 + n) % n)} aria-label="Previous">
          <ChevronLeft aria-hidden />
        </button>
        <div className="sv-ring__dots" aria-hidden="true">
          {items.map((it, i) => (
            <i key={it.title} className={i === cur ? "is-on" : ""} />
          ))}
        </div>
        <button type="button" onClick={() => setCur((c) => (c + 1) % n)} aria-label="Next">
          <ChevronRight aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* ───────────── WHY: sticky stacking 3D cards ───────────── */
export function WhyStack({ items }: { items: Item[] }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".sv-stack__card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((c, i) => {
        const inner = c.firstElementChild as HTMLElement;
        const next = cards[i + 1];
        if (!next) return;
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
    <ol className="sv-stack" ref={list}>
      {items.map((w, i) => (
        <li key={w.title} className="sv-stack__card" style={css({ "--i": i, "--hue": hues[i % hues.length] })}>
          <div className="sv-stack__inner">
            <div className="sv-stack__copy">
              <h3 className="font-heading">{w.title}</h3>
              <p>{w.body}</p>
            </div>
            <div className="sv-stack__art">
              <span className="sv-stack__halo" />
              <span className="sv-stack__orbit" />
              <Icon3D icon={whyIcon(i)} color={hues[i % hues.length]} depth={14} size="8rem" />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
