"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { Pause, Play } from "lucide-react";
import { ServiceScene } from "@/app/(home)/_components/ServiceScene";
import { useAutoCarousel } from "@/app/(home)/_hooks/useAutoCarousel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTilt } from "@/app/(home)/_hooks/useTilt";
import type { ServiceLane } from "@/app/(home)/_types/home.types";

type ServiceShowcaseProps = {
  lanes: ServiceLane[];
};

/** How long each service stays up; its scene's animation is timed to fit. */
const SERVICE_MS = 6500;

/** Position of a lane's first service in the showcase's flat list. */
function laneStart(lanes: ServiceLane[], laneIndex: number) {
  return lanes.slice(0, laneIndex).reduce((count, lane) => count + lane.services.length, 0);
}

/**
 * Both lanes' services as one autoplaying showcase. The lane tabs jump between
 * software and marketing; the list picks a service; the stage plays its scene.
 * Autoplay runs through all eight services and pauses on hover, keyboard
 * focus, off-screen, or for reduced motion.
 */
export function ServiceShowcase({ lanes }: ServiceShowcaseProps) {
  const items = lanes.flatMap((lane) => lane.services.map((service) => ({ lane, service })));
  const prefersReducedMotion = usePrefersReducedMotion();
  const {
    index,
    isPaused,
    isPlaying,
    isOnScreen,
    goTo,
    next,
    togglePaused,
    observeRef,
    pauseProps,
  } = useAutoCarousel(items.length);
  const tiltProps = useTilt<HTMLDivElement>(prefersReducedMotion);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeLane = items[index].lane;
  const laneIndex = lanes.indexOf(activeLane);

  // The hero's "All software services" / "All marketing services" links land here.
  useEffect(() => {
    const showLaneFromHash = () => {
      const i = lanes.findIndex((lane) => `#${lane.id}` === window.location.hash);
      if (i >= 0) goTo(laneStart(lanes, i));
    };
    window.addEventListener("hashchange", showLaneFromHash);
    const frame = requestAnimationFrame(showLaneFromHash);
    return () => {
      window.removeEventListener("hashchange", showLaneFromHash);
      cancelAnimationFrame(frame);
    };
  }, [lanes, goTo]);

  const selectLane = (i: number) => {
    if (i !== laneIndex) goTo(laneStart(lanes, i));
  };

  // Tabs follow the ARIA pattern: arrow keys move between them and select.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const i = (laneIndex + step + lanes.length) % lanes.length;
    selectLane(i);
    tabRefs.current[i]?.focus();
  };

  return (
    <section
      ref={observeRef}
      className="svc"
      data-lane={activeLane.id}
      data-onscreen={isOnScreen}
      aria-labelledby="svc-title"
    >
      <span className="svc__glow svc__glow--software" aria-hidden="true" />
      <span className="svc__glow svc__glow--marketing" aria-hidden="true" />

      <div className="home-container svc__inner">
        <header className="svc__head" data-reveal>
          <div className="svc__intro">
            <h2 id="svc-title" className="svc__title">
              Our services
            </h2>
            <div className="svc__summaries">
              {lanes.map((lane) => (
                <p
                  key={lane.id}
                  className="svc__summary"
                  data-active={lane === activeLane}
                  aria-hidden={lane !== activeLane}
                >
                  {lane.summary}
                </p>
              ))}
            </div>
          </div>

          <div className="svc__tabs" role="tablist" aria-label="Service areas">
            <span className="svc__tabs-pill" aria-hidden="true" />
            {lanes.map((lane, i) => (
              <button
                key={lane.id}
                ref={(element) => {
                  tabRefs.current[i] = element;
                }}
                type="button"
                role="tab"
                id={lane.id}
                className="svc__tab"
                aria-selected={lane === activeLane}
                aria-controls="svc-panel"
                tabIndex={lane === activeLane ? 0 : -1}
                onClick={() => selectLane(i)}
                onKeyDown={onTabKeyDown}
              >
                {lane.title}
              </button>
            ))}
          </div>
        </header>

        <div id="svc-panel" className="svc__body" role="tabpanel" aria-labelledby={activeLane.id} data-reveal>
          <div className="svc__stage" {...pauseProps}>
            <div className="svc__tilt" {...tiltProps}>
              <div className="svc__frame">
                {items.map(({ service }, i) => (
                  <ServiceScene key={service.href} scene={service.scene} isActive={i === index} />
                ))}
              </div>
            </div>

            <div className="svc__captions" aria-live={isPlaying ? "off" : "polite"}>
              {items.map(({ service }, i) => {
                const isActive = i === index;
                return (
                  <div
                    key={service.href}
                    className="svc__caption"
                    data-active={isActive}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <h3 className="svc__name">{service.title}</h3>
                    <p className="svc__text">{service.description}</p>
                    <Link href={service.href} className="svc__link">
                      {service.linkLabel}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="svc__side" {...pauseProps}>
            {/* A new key replays the list's entrance when the lane changes. */}
            <ul key={activeLane.id} className="svc__list">
              {activeLane.services.map((service, i) => {
                const itemIndex = laneStart(lanes, laneIndex) + i;
                const isActive = itemIndex === index;
                return (
                  <li key={service.href} style={{ "--i": i } as CSSProperties}>
                    <button
                      type="button"
                      className="svc__item"
                      aria-current={isActive}
                      onClick={() => goTo(itemIndex)}
                    >
                      <span className="svc__icon">
                        <Image src={service.iconSrc} alt="" width={40} height={40} />
                      </span>
                      <span className="svc__item-title">{service.title}</span>
                      <span className="svc__progress" aria-hidden="true">
                        {isActive ? (
                          <span
                            // A new key restarts the bar for every service.
                            key={index}
                            className="svc__fill"
                            style={{
                              animationDuration: `${SERVICE_MS}ms`,
                              animationPlayState: isPlaying ? "running" : "paused",
                            }}
                            onAnimationEnd={next}
                          />
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="svc__actions">
              <Link href={activeLane.cta.href} className="home-btn svc__cta">
                {activeLane.cta.label}
              </Link>
              <button
                type="button"
                className="svc__pause"
                onClick={togglePaused}
                aria-label={isPaused ? "Play services slideshow" : "Pause services slideshow"}
              >
                {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
