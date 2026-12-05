"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";

const faqs = [
  {
    question: "How can digital marketing benefit my business?",
    answer:
      "It increases your online visibility, attracts targeted customers, and helps grow your brand faster.",
  },
  {
    question: "What services do you provide?",
    answer:
      " We offer SEO, social media marketing, website development, and complete IT solutions.       ",
  },
  {
    question: "Do you provide SEO services?",
    answer:
      " Yes, we optimize your website to rank higher on search engines and drive organic traffic. ",
  },
  {
    question: "Can you build websites for my business?",
    answer:
      " Yes, we create modern, responsive, and user-friendly websites tailored to your needs.",
  },
];

type FaqSectionClientProps = {
  imageSrc: string;
  imageAlt: string;
};

export function FaqSectionClient({ imageSrc, imageAlt }: FaqSectionClientProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[var(--clients-section-bg)] py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="relative w-full min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white p-2 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="aspect-square w-full overflow-hidden rounded-xl">
                <div className="relative h-full min-h-0 w-full overflow-hidden rounded-xl">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 432px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionTitle
              subtitle="Questions"
              title="Short Faqs"
              className="mb-6 text-center lg:text-left"
              titleClassName="mt-2 mx-auto lg:mx-0"
            />

            <div className="space-y-2">
              {faqs.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={item.question} className="border-b border-zinc-200 pb-2">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className=" cursor-pointer flex w-full items-center justify-between py-3 text-left text-[18px] font-semibold"
                    >
                      <span className={isOpen ? "text-[var(--secondary-color)]" : "text-[#2f2f3c]"}>
                        {item.question}
                      </span>
                      <span className="text-[26px] leading-none text-[#2f2f3c]">{isOpen ? "−" : "+"}</span>
                    </button>

                    <div
                      className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0">
                        <div
                          className="mb-2 rounded-md bg-white px-5 py-4 text-[16px] leading-8 text-[#4a4a57]"
                          style={{ fontFamily: "var(--secondary-font), sans-serif" }}
                        >
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
