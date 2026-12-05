"use client";

import { useState } from "react";

/** Animated accordion: smooth height via grid rows, rotating plus icon, numbered items. */
export function WdFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="wd-faq__list">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`wd-faq__item ${isOpen ? "is-open" : ""}`} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`wd-faq-${i}`} id={`wd-faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="wd-faq__q">{it.q}</span>
                <span className="wd-faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="wd-faq__panel" id={`wd-faq-${i}`} role="region" aria-labelledby={`wd-faq-q-${i}`}>
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
