"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import BlazeSlider from "blaze-slider";
import "blaze-slider/dist/blaze.css";
import type { Testimonial } from "@/app/about/_types/testimonial.types";

type Props = {
  items: Testimonial[];
};

export function TestimonialsBlazeCarousel({ items }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const slider = new BlazeSlider(el, {
      all: {
        slidesToShow: 1,
        slidesToScroll: 1,
        slideGap: "20px",
        loop: true,
        enablePagination: false,
        enableAutoplay: false,
        draggable: true,
        transitionDuration: 420,
      },
      "(min-width: 768px)": {
        slidesToShow: 2,
        slideGap: "24px",
      },
      "(min-width: 1024px)": {
        slideGap: "28px",
      },
    });

    return () => {
      slider.destroy();
    };
  }, [items.length]);

  return (
    <div className="relative w-full">
      <div ref={rootRef} className="blaze-slider w-full max-w-full">
        <div className="blaze-track-container overflow-hidden rounded-xl">
          <div className="blaze-track py-1">
            {items.map((item) => (
              <article
              key={item.id}
              className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-zinc-100/90 bg-zinc-50/80 p-6 shadow-[0_12px_44px_rgba(15,23,42,0.07)] sm:min-h-0 sm:p-7 md:p-8"
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 z-0 -translate-y-full bg-[linear-gradient(135deg,var(--primary),var(--tertiary-color))] transition-transform duration-700 ease-in-out group-hover:translate-y-0" />
            
              {/* Content */}
              <div className="relative z-10 flex h-full flex-col">
                <Image
                  src="/images/about/testi-queto.png"
                  alt=""
                  width={80}
                  height={62}
                  className="pointer-events-none absolute right-5 top-5 h-11 w-auto opacity-85 transition duration-500 group-hover:brightness-0 group-hover:invert sm:right-6 sm:top-6 sm:h-12"
                  aria-hidden
                />
            
                <div className="flex gap-4 pr-14 sm:pr-16">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:h-[52px] sm:w-[52px]">
                    <Image
                      src={item.avatarSrc}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
            
                  <div className="min-w-0 pt-1">
                    <p
                      className="text-[17px] font-bold text-[#2f2f3c] transition-colors duration-500 group-hover:text-white"
                      style={{ fontFamily: "var(--primary-font), sans-serif" }}
                    >
                      {item.name}
                    </p>
            
                    <p
                      className="mt-0.5 text-[15px] text-zinc-500 transition-colors duration-500 group-hover:text-white/80"
                      style={{ fontFamily: "var(--secondary-font), sans-serif" }}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
            
                <p
                  className="mt-5 flex-1 text-[16px] leading-[1.7] text-[#5a5a66] transition-colors duration-500 group-hover:text-white/90"
                  style={{ fontFamily: "var(--secondary-font), sans-serif" }}
                >
                  {item.quote}
                </p>
            
                <div
                  className="mt-6 flex gap-1 text-[19px] leading-none text-amber-400 transition duration-500 group-hover:text-white"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            </article>
              // <article
              //   key={item.id}
              //   className="relative !bg-black/50 flex min-h-[280px] flex-col rounded-2xl border border-zinc-100/90 bg-zinc-50/80 p-6 shadow-[0_12px_44px_rgba(15,23,42,0.07)] sm:min-h-0 sm:p-7 md:p-8"
              // >
              //   <Image
              //     src="/images/about/testi-queto.png"
              //     alt=""
              //     width={80}
              //     height={62}
              //     className="pointer-events-none absolute right-5 top-5 h-11 w-auto opacity-85 sm:right-6 sm:top-6 sm:h-12"
              //     aria-hidden
              //   />

              //   <div className="flex gap-4 pr-14 sm:pr-16">
              //     <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:h-[52px] sm:w-[52px]">
              //       <Image
              //         src={item.avatarSrc}
              //         alt={item.name}
              //         fill
              //         className="object-cover"
              //         sizes="56px"
              //       />
              //     </div>
              //     <div className="min-w-0 pt-1">
              //       <p
              //         className="text-[17px] font-bold text-[#2f2f3c]"
              //         style={{ fontFamily: "var(--primary-font), sans-serif" }}
              //       >
              //         {item.name}
              //       </p>
              //       <p
              //         className="mt-0.5 text-[15px] text-zinc-500"
              //         style={{ fontFamily: "var(--secondary-font), sans-serif" }}
              //       >
              //         {item.role}
              //       </p>
              //     </div>
              //   </div>

              //   <p
              //     className="mt-5 flex-1 text-[16px] leading-[1.7] text-[#5a5a66]"
              //     style={{ fontFamily: "var(--secondary-font), sans-serif" }}
              //   >
              //     {item.quote}
              //   </p>

              //   <div
              //     className="mt-6 flex gap-1 text-[19px] leading-none text-amber-400"
              //     aria-label={`${item.rating} out of 5 stars`}
              //   >
              //     {Array.from({ length: item.rating }).map((_, i) => (
              //       <span key={i}>★</span>
              //     ))}
              //   </div>
              // </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            className="blaze-prev inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg font-semibold text-[#2f2f3c] shadow-sm transition hover:bg-zinc-50"
            aria-label="Previous testimonials"
          >
            ‹
          </button>
          <button
            type="button"
            className="blaze-next inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg font-semibold text-[#2f2f3c] shadow-sm transition hover:bg-zinc-50"
            aria-label="Next testimonials"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
