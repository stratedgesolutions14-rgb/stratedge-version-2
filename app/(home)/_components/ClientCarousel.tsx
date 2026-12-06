"use client";

import Image from "next/image";
import { useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from "lucide-react";
import { useAutoCarousel } from "@/app/(home)/_hooks/useAutoCarousel";
import type { ClientShowcaseItem } from "@/app/(home)/_types/home.types";

type ClientCarouselProps = {
  clients: ClientShowcaseItem[];
};

/** How long each client stays in front. */
const CLIENT_MS = 3200;
/** How far a drag must travel before it turns the carousel. */
const SWIPE_PX = 40;

/**
 * Clients as a 3D cover flow: the client in front faces you, the others fan
 * out to each side. It turns on its own (pausing on hover, keyboard focus,
 * off-screen and for reduced motion); clicking a side card or dragging turns
 * it too.
 *
 * With few clients the list is drawn twice, so the cards wrapping round from
 * one end to the other always do it out of sight. The first copy is the real,
 * readable list; the second is hidden from assistive tech.
 */
export function ClientCarousel({ clients }: ClientCarouselProps) {
  const copies = clients.length < 8 ? 2 : 1;
  const slots = Array.from({ length: clients.length * copies }, (_, i) => ({
    client: clients[i % clients.length],
    isCopy: i >= clients.length,
  }));
  const {
    index,
    isPaused,
    isPlaying,
    isOnScreen,
    goTo,
    next,
    previous,
    togglePaused,
    observeRef,
    pauseProps,
  } = useAutoCarousel(slots.length);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const activeClient = slots[index].client;
  const clientIndex = index % clients.length;

  /** Position of a card relative to the one in front, wrapped to the nearest way round. */
  const offsetOf = (slot: number) => {
    const count = slots.length;
    return ((((slot - index) % count) + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
  };

  const dragProps = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      dragStart.current = event.clientX;
      dragged.current = false;
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      if (dragStart.current === null) return;
      const distance = event.clientX - dragStart.current;
      dragStart.current = null;
      if (Math.abs(distance) < SWIPE_PX) return;
      dragged.current = true;
      if (distance < 0) next();
      else previous();
    },
    onPointerCancel: () => {
      dragStart.current = null;
    },
  };

  return (
    <section
      ref={observeRef}
      className="cl"
      data-onscreen={isOnScreen}
      aria-labelledby="cl-title"
      aria-roledescription="carousel"
    >
      <span className="cl__halo" aria-hidden="true" />

      <div className="home-container">
        <header className="cl__head" data-reveal>
          <h2 id="cl-title" className="cl__title">
            Our clients
          </h2>
        </header>

        <p className="sr-only" aria-live={isPlaying ? "off" : "polite"}>
          Client {clientIndex + 1} of {clients.length}: {activeClient.name}
        </p>

        <div className="cl__stage" {...pauseProps} {...dragProps} data-reveal>
          <ul className="cl__ring">
            {slots.map(({ client, isCopy }, slot) => {
              const offset = offsetOf(slot);
              const distance = Math.abs(offset);
              const isFront = offset === 0;
              return (
                <li
                  key={slot}
                  className="cl__card"
                  data-front={isFront}
                  data-far={distance > 3}
                  aria-hidden={isCopy || undefined}
                  style={{ "--k": offset, "--d": distance } as CSSProperties}
                  onClick={() => {
                    if (!isFront && !dragged.current) goTo(slot);
                    dragged.current = false;
                  }}
                >
                  <figure className="cl__figure">
                    <span className="cl__logo">
                      <Image
                        src={client.logoSrc}
                        alt={isCopy ? "" : `${client.name} logo`}
                        width={240}
                        height={160}
                        sizes="15rem"
                        draggable={false}
                      />
                    </span>
                    <figcaption className="cl__name">{client.name}</figcaption>
                  </figure>
                  {client.url && !isCopy ? (
                    <a
                      href={client.url}
                      className="cl__visit"
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isFront ? undefined : -1}
                    >
                      Visit website
                      <ExternalLink aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <span className="cl__floor" aria-hidden="true" />
        </div>

        {/*
          Not shown: the carousel turns on its own. Keyboard users can tab here
          to pause or turn it, and the controls appear while focused. The bar
          inside times each client.
        */}
        <div className="cl__controls" {...pauseProps}>
          <button type="button" className="cl__button" onClick={previous} aria-label="Previous client">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cl__button"
            onClick={togglePaused}
            aria-label={isPaused ? "Play client carousel" : "Pause client carousel"}
          >
            {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
          <button type="button" className="cl__button" onClick={next} aria-label="Next client">
            <ChevronRight aria-hidden="true" />
          </button>
          <span className="cl__timer" aria-hidden="true">
            <span
              // A new key restarts the timer for every client.
              key={index}
              className="cl__fill"
              style={{
                animationDuration: `${CLIENT_MS}ms`,
                animationPlayState: isPlaying ? "running" : "paused",
              }}
              onAnimationEnd={next}
            />
          </span>
        </div>

      </div>
    </section>
  );
}
