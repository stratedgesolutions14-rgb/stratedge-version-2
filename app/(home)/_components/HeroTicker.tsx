"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2600;

/**
 * A line under the headline that rolls through the services one by one, each
 * sliding up into place. Decorative: the services are listed in full further
 * down the page. Holds on the first with reduced motion.
 */
export function HeroTicker({ services }: { services: string[] }) {
  const [{ index, previous }, setShown] = useState({ index: 0, previous: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setShown(({ index: i }) => ({ index: (i + 1) % services.length, previous: i })), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [services.length]);

  return (
    <p className="ticker" aria-hidden="true">
      <span className="ticker__slot">
        {services.map((service, i) => (
          <span
            key={service}
            className="ticker__item"
            data-state={i === index ? "in" : i === previous ? "out" : undefined}
          >
            {service}
          </span>
        ))}
      </span>
    </p>
  );
}
