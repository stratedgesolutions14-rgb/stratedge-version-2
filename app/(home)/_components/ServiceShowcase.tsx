"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useActiveItem } from "@/app/(home)/_hooks/useActiveItem";
import { HeroVisual } from "@/components/sections/ServiceHeroVisual";
import type { HomeService } from "@/app/(home)/_types/home.types";

/**
 * The services as a tall list that lights up one service at a time as it
 * passes the middle of the window (or on hover and focus), beside a pinned
 * night panel showing the lit service's scene from its service page. Every
 * service links to its page. `more` (the link to all services) sits under the
 * list, in the same column.
 */
export function ServiceShowcase({ services, more }: { services: HomeService[]; more?: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useActiveItem(listRef);

  return (
    <div className="showcase" style={{ "--active": active } as CSSProperties}>
      <div className="showcase__main">
        <ol ref={listRef} className="showcase__list">
          {services.map((service, i) => (
            <li key={service.href} className="showcase__item" data-active={i === active || undefined}>
              <Link
                href={service.href}
                className="showcase__link"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="showcase__head">
                  <h3 className="showcase__title">{service.title}</h3>
                  <ArrowUpRight className="showcase__arrow" aria-hidden="true" />
                </span>
                <p className="showcase__text">{service.text}</p>
              </Link>
            </li>
          ))}
        </ol>
        {more}
      </div>

      <div className="showcase__stage" aria-hidden="true">
        {services.map((service, i) => (
          <div key={service.href} className="showcase__scene" data-on={i === active || undefined}>
            <HeroVisual kind={service.visual.kind} chips={service.visual.chips} label={service.title} />
          </div>
        ))}
      </div>
    </div>
  );
}
