"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { HomeFaq } from "@/app/(home)/_types/home.types";

type FaqSectionProps = {
  content: HomeFaq;
  /** FAQPage structured data, already serialised. */
  jsonLd: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Native <details>, so it works by keyboard and without JavaScript; one opens
 * at a time. Under the heading, a large number shows which question is open,
 * sliding to the next when another opens.
 */
export function FaqSection({ content, jsonLd }: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const count = content.items.length;

  return (
    <section className="faq home-light" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="home-container faq__grid">
        <header className="faq__head" data-reveal>
          <p className="sh__label">{content.label}</p>
          <h2 id="faq-title" className="sh__title">
            {content.title}
          </h2>
          <p className="faq__counter" aria-hidden="true">
            <span className="faq__counter-slot">
              <span key={open ?? "none"} className="faq__counter-num">
                {open === null ? "--" : pad(open + 1)}
              </span>
            </span>
            <span className="faq__counter-total">/ {pad(count)}</span>
          </p>
        </header>

        <div className="faq__list" data-reveal>
          {content.items.map((item, i) => (
            <details
              key={item.question}
              className="faq__item"
              name="home-faq"
              open={i === 0}
              onToggle={(e) => {
                const isOpen = e.currentTarget.open;
                setOpen((current) => (isOpen ? i : current === i ? null : current));
              }}
            >
              <summary className="faq__q">
                <h3>{item.question}</h3>
                <span className="faq__icon" aria-hidden="true">
                  <Plus />
                </span>
              </summary>
              <p className="faq__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
