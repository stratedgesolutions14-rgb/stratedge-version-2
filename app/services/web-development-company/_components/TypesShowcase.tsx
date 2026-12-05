"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { WdServiceType } from "@/app/services/web-development-company/_types/webDevelopment.types";

/** Pinned scroll showcase: the Static → Dynamic → E-commerce panels wipe in one after another while scrolling. */
export function TypesShowcase({ items }: { items: WdServiceType[] }) {
  const sec = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // scroll → q (0..n-1)
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / total));
      const q = p * (items.length - 1) * 1.08; // tiny hold at the end
      el.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(items.length - 1, Math.round(q)));
    };
    const on = () => (raf ||= requestAnimationFrame(update));
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [items.length]);


  return (
    <section ref={sec} className="wd-show" style={{ "--n": items.length } as React.CSSProperties} id="website-types">
      <div className="wd-show__sticky">
        <div className="wd-wrap wd-show__inner">
          <div className="wd-show__panels">
            {items.map((s, i) => (
              <article key={s.key} className={`wd-show__panel ${i === active ? "is-active" : i < active ? "is-past" : ""}`}>
                <h3 className="font-heading">{s.title}</h3>
                <p className="wd-show__tag">{s.tagline.join(" · ")}</p>
                <p className="wd-show__body">{s.body}</p>
                <ul>
                  {s.points.map((p, k) => (
                    <li key={p} style={{ "--k": k } as React.CSSProperties}>
                      <Check aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <p className="wd-show__best">
                  <strong>Best for:</strong> {s.bestFor}
                </p>
                <span className="wd-sr">{s.imageAlt}</span>
              </article>
            ))}
          </div>
          <div className="wd-show__rail" aria-hidden="true">
            {items.map((s, i) => (
              <span key={s.key} className={i === active ? "is-active" : ""}>
                {s.title.replace(" Website Development", "")}
              </span>
            ))}
            <i className="wd-show__bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
