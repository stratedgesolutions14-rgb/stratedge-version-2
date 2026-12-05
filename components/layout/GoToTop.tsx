"use client";

import { useEffect, useState } from "react";

export function GoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Go to top"
      className=" cursor-pointer fixed bottom-30 right-6 z-50 inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-white shadow-lg transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95 [background:var(--primary-gradient)] max-sm:size-11 max-sm:gap-0 sm:gap-2 sm:px-5 sm:py-3 md:px-3 md:py-2"
    >
      <span className="hidden sm:inline">Go To Top</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 10l7-7 7 7" />
        <path d="M12 3v18" />
      </svg>
    </button>
  );
}
