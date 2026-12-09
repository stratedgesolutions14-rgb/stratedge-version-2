"use client";

import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Clapperboard,
  Code2,
  Megaphone,
  ReceiptText,
  Search,
  Share2,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRing } from "@/app/services/_hooks/useRing";
import type { ServiceIconKey, ServicesHeroContent } from "@/app/services/_types/servicesHero.types";
import "@/app/services/_styles/services-hero.css";

const ICONS: Record<ServiceIconKey, LucideIcon> = {
  web: Code2,
  seo: Search,
  mobile: Smartphone,
  billing: ReceiptText,
  erp: Boxes,
  social: Share2,
  ads: Megaphone,
  video: Clapperboard,
};

/** Copies of each icon stacked in depth, so it reads as a solid 3D shape. */
const LAYERS = 7;

const css = (o: Record<string, string | number>) => o as CSSProperties;

/**
 * The services page hero: every service is a glass panel on a 3D ring that
 * turns by itself, one panel at a time. Drag it to spin it, use the arrows,
 * or click a panel to bring it round (the far side of the ring shows the
 * panels' glass backs); the panel in front lights up in its
 * colour, its icon stands out in 3D, and its name and description show
 * beneath. Clicking the front panel opens that service.
 */
export function ServicesHero({ content }: { content: ServicesHeroContent }) {
  const count = content.items.length;
  const ring = useRing(count);
  const current = content.items[ring.active];

  const onPanelClick = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    if (ring.wasDrag()) {
      e.preventDefault();
      return;
    }
    if (i !== ring.active) {
      e.preventDefault();
      ring.goTo(i);
    }
  };

  return (
    <section className="svh" aria-labelledby="svh-title" style={css({ "--accent": current.accent })}>
      <div className="svh__inner">
        <header className="svh__head">
          <div>
            <nav className="svh__crumbs" aria-label="Breadcrumb">
              <ol>
                {content.breadcrumbs.map((item) => (
                  <li key={item.label}>
                    {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 id="svh-title" className="svh__title">
              {content.title}
            </h1>
          </div>
          <p className="svh__lead">{content.lead}</p>
        </header>

        <div
          className="svh__stage"
          data-dragging={ring.dragging ? "" : undefined}
          onMouseEnter={() => ring.setPaused(true)}
          onMouseLeave={() => ring.setPaused(false)}
          onFocus={() => ring.setPaused(true)}
          onBlur={() => ring.setPaused(false)}
          {...ring.handlers}
        >
          <span className="svh__floor" aria-hidden="true" />
          <div className="svh__tilt">
            <ul className="svh__ring" aria-label="Our services" style={css({ "--turn": `${ring.rotation}deg` })}>
              {content.items.map((item, i) => {
                const Icon = ICONS[item.icon];
                const away = Math.min(Math.abs(i - ring.active), count - Math.abs(i - ring.active));
                return (
                  <li
                    key={item.href}
                    className="svh__panel"
                    data-on={i === ring.active ? "" : undefined}
                    style={css({ "--i": i, "--n": count, "--accent": item.accent, "--away": away })}
                  >
                    <Link href={item.href} className="svh__face" draggable={false} onClick={(e) => onPanelClick(e, i)}>
                      <span className="svh__icon" aria-hidden="true">
                        {Array.from({ length: LAYERS }, (_, l) => (
                          <Icon key={l} style={css({ "--l": l })} />
                        ))}
                      </span>
                      <span className="svh__name">{item.title}</span>
                    </Link>
                    <span className="svh__back" aria-hidden="true">
                      <Icon />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="svh__caption">
          <button type="button" className="svh__arrow" onClick={() => ring.go(-1)} aria-label="Previous service">
            <ArrowLeft aria-hidden="true" />
          </button>

          <div key={current.href} className="svh__detail">
            <p className="svh__cap-name">{current.title}</p>
            <p className="svh__text">{current.description}</p>
            <Link href={current.href} className="svh__cta">
              Explore {current.title} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <button type="button" className="svh__arrow" onClick={() => ring.go(1)} aria-label="Next service">
            <ArrowRight aria-hidden="true" />
          </button>
        </div>

        <div className="svh__dots" role="group" aria-label="Choose a service">
          {content.items.map((item, i) => (
            <button
              key={item.href}
              type="button"
              className="svh__dot"
              aria-label={item.title}
              aria-pressed={i === ring.active}
              style={css({ "--accent": item.accent })}
              onClick={() => ring.goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
