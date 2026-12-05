"use client";

import Image from "next/image";
import { useState } from "react";
import type { ClientLogoItem } from "@/types/clientLogo.types";
import { cn } from "@/lib/cn";

export type { ClientLogoItem };

/** Three tiled copies so translateX(-33.333%) moves exactly one logo-set width — seamless loop for any count (including 1 logo). */
const MARQUEE_COPIES = 3;

/** Limit priority hints so we do not compete heavily with the hero LCP image. */
const PRIORITY_CAP = 6;

function MarqueeLogoCell({
  logo,
  priority,
}: {
  logo: ClientLogoItem;
  priority: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative flex h-[104px] w-[176px] items-center justify-center overflow-hidden rounded-xl bg-white px-5 shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
      {!loaded ? (
        <span
          className="absolute inset-0 animate-pulse rounded-xl bg-slate-100/90"
          aria-hidden
        />
      ) : null}
      <Image
        src={logo.src}
        alt={logo.alt}
        width={145}
        height={48}
        unoptimized
        loading="eager"
        priority={priority}
        className={cn(
          "relative z-10 h-auto w-auto max-h-11 object-contain transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
        )}
        onLoadingComplete={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
}

export function ClientsCarousel({ logos }: { logos: ClientLogoItem[] }) {
  if (!logos.length) return null;

  const marqueeItems = Array.from({ length: MARQUEE_COPIES }, () => logos).flat();

  return (
    <div className="clients-marquee" aria-label="Our clients logos">
      <div className="clients-marquee-track">
        {marqueeItems.map((logo, index) => {
          const firstMarqueeCopy = index < logos.length;
          const priority = firstMarqueeCopy && index < PRIORITY_CAP;

          return (
            <div key={`${logo.src}-${index}`} className="clients-marquee-item">
              <MarqueeLogoCell logo={logo} priority={priority} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
