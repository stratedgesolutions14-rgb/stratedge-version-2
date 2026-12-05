"use client";

import { ChevronDown } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";

type FaqItem = {
  question: string;
  answer: string;
};

type WebServicesFaqProps = {
  title: string;
  subtitle: string;
  items: FaqItem[];
  sectionClassName?: string;
};

export function WebServicesFaq({ title, subtitle, items, sectionClassName }: WebServicesFaqProps) {
  if (!items.length) return null;

  return (
    <section className={`py-10 ${sectionClassName ?? "bg-[#f3f3f3]"}`}>
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">{title}</h3>
          <p className="mt-3 text-base text-zinc-600 md:text-lg">{subtitle}</p>
        </div>

        <Accordion
          defaultValue={[items[0].question]}
          className="mx-auto mt-8 flex max-w-5xl flex-col gap-4"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="group/faq-item rounded-3xl border border-zinc-200 bg-white px-7 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.04)] transition-colors not-last:border-b data-open:border-[var(--tertiary-color)] data-open:shadow-[0_10px_24px_rgba(124,58,237,0.12)]"
            >
              <AccordionTrigger className="cursor-pointer items-center gap-3 py-4 text-left text-sm font-semibold text-zinc-700 hover:no-underline md:text-base [&_[data-slot=accordion-trigger-icon]]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden
                  className="ml-auto size-5 shrink-0 text-[var(--tertiary-color)] transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-180"
                />
              </AccordionTrigger>
              <AccordionContent className="border-t border-zinc-200/80 pt-4 pr-8 pb-3 text-sm leading-8 text-zinc-500 md:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
