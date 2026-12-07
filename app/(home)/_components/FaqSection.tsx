import { Check, MessageCircleQuestion, Plus } from "lucide-react";
import type { HomeFaq } from "@/app/(home)/_types/home.types";

type FaqSectionProps = {
  content: HomeFaq;
  /** FAQPage structured data, already serialised. */
  jsonLd: string;
};

/**
 * Native <details>, so it works by keyboard and without JavaScript; one opens
 * at a time. Beside the list, a small looping chat: a question, a reply being
 * typed, then a thank-you tick.
 */
export function FaqSection({ content, jsonLd }: FaqSectionProps) {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="home-container faq__grid">
        <header className="faq__head" data-reveal>
          <p className="sh__label">{content.label}</p>
          <h2 id="faq-title" className="sh__title" data-perch="end">
            {content.title}
          </h2>
          <div className="faq__chat" aria-hidden="true">
            <span className="faq__bubble faq__bubble--ask">
              <MessageCircleQuestion />
              <i />
              <i />
              <i />
            </span>
            <span className="faq__bubble faq__bubble--reply">
              <span className="faq__typing">
                <i />
                <i />
                <i />
              </span>
              <span className="faq__lines">
                <b />
                <b />
                <b />
              </span>
            </span>
            <span className="faq__bubble faq__bubble--thanks">
              <Check />
            </span>
          </div>
        </header>
        <div className="faq__list" data-reveal>
          {content.items.map((item, i) => (
            <details key={item.question} className="faq__item" name="home-faq" open={i === 0}>
              <summary className="faq__q">
                <h3>{item.question}</h3>
                <Plus aria-hidden="true" className="faq__icon" />
              </summary>
              <p className="faq__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
