"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, FocusEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeftRight,
  Code2,
  Megaphone,
  Pause,
  Play,
} from "lucide-react";
import { MarketingBrowser } from "@/app/(home)/_components/MarketingBrowser";
import { useEdgeDrag } from "@/app/(home)/_hooks/useEdgeDrag";
import { useAutoCarousel } from "@/app/(home)/_hooks/useAutoCarousel";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { HeroSlide, HomeIntro } from "@/app/(home)/_types/home.types";

/** How long each slide stays up while autoplaying. */
const SLIDE_MS = 6500;

type EdgeHeroProps = {
  intro: HomeIntro;
  slides: HeroSlide[];
  /** next/font variables for the display and code typefaces. */
};

/**
 * The home hero: software on the left, marketing on the right, and a
 * draggable edge between them. Each half hides a picture under the other one.
 * The carousel swaps the service pair on both halves at once.
 */
export function EdgeHero({ intro, slides }: EdgeHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const {
    index,
    isPaused,
    isPlaying,
    isOnScreen,
    next,
    previous,
    togglePaused,
    observeRef,
    pauseProps,
  } = useAutoCarousel(slides.length);
  const { rootRef, handleProps, center, min, max } = useEdgeDrag(prefersReducedMotion);
  const active = slides[index];

  // Focus on a half's links brings the edge back to the middle, so they are never covered.
  const copyProps = {
    ...pauseProps,
    onFocus: (event: FocusEvent<HTMLElement>) => {
      pauseProps.onFocus(event);
      center();
    },
  };

  return (
    <section
      ref={observeRef}
      className="edge-hero"
      aria-labelledby="home-hero-title"
      aria-roledescription="carousel"
      data-onscreen={isOnScreen}
    >
      <h1 id="home-hero-title" className="edge-sr-only">
        {intro.title}
      </h1>
      {/* Announces the new pair only when slides are not changing on their own. */}
      <p className="edge-sr-only" aria-live={isPlaying ? "off" : "polite"}>
        {`Slide ${index + 1} of ${slides.length}: ${active.label}`}
      </p>

      <div ref={rootRef} className="edge" style={{ "--edge": 0.5 } as CSSProperties}>
        {/* ---------- Software half (underneath) ---------- */}
        <div className="edge-world edge-world--software">
          <div className="edge-photo edge-photo--software">
            <Image
              src={intro.softwarePhoto.src}
              alt={intro.softwarePhoto.alt}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Real sites we built: the picture hidden under the marketing half. */}
          <figure className="edge-showcase edge-showcase--software">
            <div className="edge-showcase__bar" aria-hidden="true">
              <span className="edge-showcase__lights">
                <span />
                <span />
                <span />
              </span>
              <span className="edge-showcase__address">{active.software.showcase.address}</span>
            </div>
            <div className="edge-showcase__screen">
              {slides.map((slide, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                  <Image
                    key={slide.id}
                    src={slide.software.showcase.imageSrc}
                    alt={`Website we built for ${slide.software.showcase.name}`}
                    fill
                    sizes="(min-width: 900px) 40vw, 92vw"
                    className="edge-showcase__image"
                    data-active={isActive}
                    aria-hidden={!isActive}
                  />
                );
              })}
            </div>
            <figcaption className="edge-showcase__caption">
              Built by StratEdge: <strong>{active.software.showcase.name}</strong>
            </figcaption>
          </figure>

          <div className="edge-copy edge-copy--software" {...copyProps}>
            <p className="edge-tag">
              <Code2 aria-hidden="true" />
              Software development
            </p>
            <h2 className="edge-title">
              <span className="edge-lead">{intro.softwareLead}</span>{" "}
              <span className="edge-words">
                {slides.map((slide, slideIndex) => (
                  <span
                    key={slide.id}
                    className="edge-word"
                    data-active={slideIndex === index}
                    aria-hidden={slideIndex !== index}
                  >
                    {slide.software.word}
                  </span>
                ))}
              </span>
            </h2>
            <div className="edge-slides">
              {slides.map((slide, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                  <div
                    key={slide.id}
                    className="edge-slide"
                    data-active={isActive}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${slideIndex + 1} of ${slides.length}: ${slide.label}, software`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <p className="edge-text">{slide.software.text}</p>
                    <div className="edge-actions">
                      <Link href={slide.software.link.href} className="edge-btn edge-btn--software">
                        {slide.software.link.label}
                      </Link>
                      <a href={intro.softwareAll.href} className="edge-link">
                        {intro.softwareAll.label}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------- Marketing half (on top, starts at the edge) ---------- */}
        <div className="edge-clip">
          <div className="edge-world edge-world--marketing">
            <div className="edge-photo edge-photo--marketing">
              <Image
                src={intro.marketingPhoto.src}
                alt={intro.marketingPhoto.alt}
                fill
                sizes="100vw"
                loading="eager"
              />
            </div>
            <div className="edge-glow" aria-hidden="true" />
            <svg className="edge-curves" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 560 C 220 540, 340 470, 470 400 S 760 250, 1000 40" />
              <path d="M0 590 C 260 575, 400 520, 540 450 S 820 300, 1000 150" />
            </svg>

            {/* Where the marketing lives: the picture hidden under the software half. */}
            <MarketingBrowser slides={slides} index={index} />

            <div className="edge-copy edge-copy--marketing" {...copyProps}>
              <p className="edge-tag">
                <Megaphone aria-hidden="true" />
                Digital marketing
              </p>
              <h2 className="edge-title">
                <span className="edge-lead">{intro.marketingLead}</span>{" "}
                <span className="edge-words">
                  {slides.map((slide, slideIndex) => (
                    <span
                      key={slide.id}
                      className="edge-word"
                      data-active={slideIndex === index}
                      aria-hidden={slideIndex !== index}
                    >
                      {slide.marketing.word}
                    </span>
                  ))}
                </span>
              </h2>
              <div className="edge-slides">
                {slides.map((slide, slideIndex) => {
                  const isActive = slideIndex === index;
                  return (
                    <div
                      key={slide.id}
                      className="edge-slide"
                      data-active={isActive}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${slideIndex + 1} of ${slides.length}: ${slide.label}, marketing`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                    >
                      <p className="edge-text">{slide.marketing.text}</p>
                      <div className="edge-actions">
                        <Link href={slide.marketing.link.href} className="edge-btn edge-btn--marketing">
                          {slide.marketing.link.label}
                        </Link>
                        <a href={intro.marketingAll.href} className="edge-link">
                          {intro.marketingAll.label}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- The edge itself ---------- */}
        <div className="edge-track">
          <div
            {...handleProps}
            className="edge-handle"
            role="slider"
            tabIndex={0}
            aria-label="Edge between software and marketing"
            aria-orientation="horizontal"
            aria-valuemin={min * 100}
            aria-valuemax={max * 100}
            aria-valuenow={50}
            aria-valuetext="Software 50%, marketing 50%"
          >
            <span className="edge-knob">
              <ChevronsLeftRight aria-hidden="true" />
            </span>
            <span className="edge-hint" aria-hidden="true">
              Drag me
            </span>
          </div>
        </div>
      </div>

      {/* ---------- Carousel controls ---------- */}
      <div className="edge-controls" {...pauseProps}>
        <button type="button" className="edge-control" onClick={previous} aria-label="Previous pair">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="edge-control"
          onClick={togglePaused}
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
        >
          {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
        <button type="button" className="edge-control" onClick={next} aria-label="Next pair">
          <ChevronRight aria-hidden="true" />
        </button>
        <span className="edge-controls__label" aria-hidden="true">
          <span className="edge-controls__count">
            {index + 1}/{slides.length}
          </span>
          {active.label}
        </span>
        <span className="edge-controls__progress" aria-hidden="true">
          <span
            // A new key restarts the bar for every slide.
            key={index}
            className="edge-controls__fill"
            style={{
              animationDuration: `${SLIDE_MS}ms`,
              animationPlayState: isPlaying ? "running" : "paused",
            }}
            onAnimationEnd={next}
          />
        </span>
      </div>
    </section>
  );
}
