"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ServiceScene } from "@/app/(home)/_components/ServiceScene";
import { useActiveItem } from "@/app/(home)/_hooks/useActiveItem";
import type { HomeService } from "@/app/(home)/_types/home.types";

/**
 * The services as a tall list that lights up one service at a time as it
 * passes the middle of the window (or on hover and focus), beside a pinned 3D
 * tile that turns to a small working picture of the lit service. Every service links to its
 * page.
 */
export function ServiceShowcase({ services }: { services: HomeService[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useActiveItem(listRef);

  return (
    <div className="showcase" style={{ "--active": active } as CSSProperties}>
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

      <div className="showcase__stage" aria-hidden="true">
        <div className="showcase__tile" data-perch="top">
          {services.map((service, i) => {
            const offset = i - active;
            return (
              <span
                key={service.href}
                className="showcase__face"
                data-state={offset === 0 ? "on" : offset < 0 ? "past" : "next"}
              >
                <ServiceScene kind={service.icon} />
              </span>
            );
          })}
        </div>
        <span className="showcase__halo" />
      </div>
    </div>
  );
}
