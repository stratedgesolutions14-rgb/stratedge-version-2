"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import type { SiteImageEntry } from "@/types/siteImage.types";

const Particles = dynamic(() => import("@/app/(home)/_components/Particles"), {
  ssr: false,
  loading: () => null,
});

export function HeroSectionClient({ image }: { image: SiteImageEntry }) {

  const particleColors = useMemo(() => ["#e84f78", "#e84f78", "#e84f78"], []);

  const particlesProps = useMemo(
    () => ({
      particleColors,
      particleCount: 200,
      particleSpread: 10,
      speed: 0.1,
      particleBaseSize: 22,
      moveParticlesOnHover: false,
      alphaParticles: false,
      disableRotation: false,
      pixelRatio: 1,
    }),
    [particleColors]
  );

  return (
    <section className="relative flex min-h-[calc(100dvh-81px)] items-center overflow-hidden md:h-[calc(100dvh-81px)]">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <Particles {...particlesProps} className="block h-full w-full" />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] flex-col justify-center gap-12 px-4 py-10 md:flex-row md:items-center md:gap-8 md:py-0">
        <div className="w-full md:w-1/2">
          <h1
            className="max-w-[620px] text-[34px] leading-[1.25] font-extrabold text-[#2f2f3c]"
            style={{ fontFamily: "var(--primary-font), sans-serif" }}
          >
            Smart Technology &amp; Marketing Solutions Built for Growth
          </h1>

          <p
            className="mt-6 max-w-[610px] text-base leading-9 font-normal text-[#4a4a57]"
            style={{ fontFamily: "var(--secondary-font), sans-serif" }}
          >
            StratEdge Solutions combines result-driven SEO, digital marketing, web development, ERP, CRM,
            and advanced healthcare &amp; billing software to deliver high-performance, scalable solutions that
            streamline operations, boost conversions, and accelerate long-term business growth.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
            <Link
              href="/services"
              className="w-full sm:w-auto text-center rounded-full px-9 py-4 text-base font-semibold text-white shadow-[0_12px_28px_rgba(232,79,120,0.3)]"
              style={{ background: "var(--primary-gradient)" }}
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="default-btn-one inline-flex w-full items-center justify-center text-center sm:w-auto rounded-full bg-white px-9 py-4 text-base font-semibold text-[var(--secondary-color)] shadow-[0_12px_24px_rgba(18,18,18,0.08)]"
            >
              <span className="default-btn-one-fill" aria-hidden />
              <span className="default-btn-one-label">Book a free demo</span>
            </Link>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:w-1/2">
          <Image
            src={image.imageUrl}
            alt={image.imageAlt}
            width={700}
            height={700}
            priority
            fetchPriority="high"
            sizes="(min-width: 1280px) 560px, (min-width: 768px) 50vw, 92vw"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
