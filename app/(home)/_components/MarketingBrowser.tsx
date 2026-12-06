import Image from "next/image";
import { Mic, Play, Search } from "lucide-react";
import type { HeroSlide, MarketingShowcase, SearchListing } from "@/app/(home)/_types/home.types";

type MarketingBrowserProps = {
  slides: HeroSlide[];
  index: number;
};

/*
 * The frame hidden under the software half: the page each marketing service
 * lives on, drawn in HTML so it stays sharp. It mirrors the software half's
 * browser frame. Styles: `.mb-*` in _styles/edge-hero.css.
 */

function SearchBar({ query }: { query: string }) {
  return (
    <div className="mb-search__bar">
      <Search aria-hidden="true" />
      <span>{query}</span>
      <Mic aria-hidden="true" className="mb-search__mic" />
    </div>
  );
}

function SearchTabs() {
  return (
    <div className="mb-search__tabs" aria-hidden="true">
      <span data-current="true">All</span>
      <span>Images</span>
      <span>Videos</span>
      <span>News</span>
      <span>Maps</span>
    </div>
  );
}

function Listing({ listing, sponsored, extensions }: { listing: SearchListing; sponsored?: boolean; extensions?: string[] }) {
  return (
    <div className="mb-result mb-result--ours">
      {sponsored ? <p className="mb-result__sponsored">Sponsored</p> : null}
      <div className="mb-result__site">
        <span className="mb-result__favicon">
          <Image src={listing.logoSrc} alt="" width={40} height={40} />
        </span>
        <span>
          <span className="mb-result__name">{listing.site}</span>
          <span className="mb-result__crumb">{listing.crumb}</span>
        </span>
      </div>
      <p className="mb-result__title">{listing.title}</p>
      <p className="mb-result__text">{listing.description}</p>
      {extensions ? (
        <div className="mb-result__extensions">
          {extensions.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ) : (
        <div className="mb-result__sitelinks">
          {listing.sitelinks.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Other results, drawn as grey lines so only our listing reads. */
function OtherResult() {
  return (
    <div className="mb-result mb-result--other" aria-hidden="true">
      <span className="mb-line mb-line--short" />
      <span className="mb-line mb-line--title" />
      <span className="mb-line" />
      <span className="mb-line mb-line--mid" />
    </div>
  );
}

function Page({ showcase }: { showcase: MarketingShowcase }) {
  switch (showcase.kind) {
    case "search":
    case "ads":
      return (
        <div className="mb-search">
          <SearchBar query={showcase.query} />
          <SearchTabs />
          {showcase.kind === "ads" ? (
            <Listing listing={showcase.listing} sponsored extensions={showcase.extensions} />
          ) : (
            <Listing listing={showcase.listing} />
          )}
          <OtherResult />
          <OtherResult />
        </div>
      );
    case "social":
      return (
        <div className="mb-social">
          <div className="mb-social__head">
            <span className="mb-social__avatar">
              <Image src={showcase.logoSrc} alt="" width={120} height={120} />
            </span>
            <div className="mb-social__info">
              <p className="mb-social__handle">
                {showcase.handle}
                <span className="mb-social__follow">Follow</span>
                <span className="mb-social__message">Message</span>
              </p>
              <p className="mb-social__name">{showcase.name}</p>
              <p className="mb-social__bio">{showcase.bio}</p>
            </div>
          </div>
          <div className="mb-social__grid">
            {showcase.posts.map((src) => (
              <span key={src} className="mb-social__post">
                <Image src={src} alt="" fill sizes="10rem" />
              </span>
            ))}
          </div>
        </div>
      );
    case "video":
      return (
        <div className="mb-video">
          <div className="mb-video__main">
            <span className="mb-video__player">
              <Image src={showcase.imageSrc} alt="" fill sizes="26rem" />
              <span className="mb-video__play" aria-hidden="true">
                <Play />
              </span>
              <span className="mb-video__bar" aria-hidden="true">
                <span />
              </span>
            </span>
            <p className="mb-video__title">{showcase.title}</p>
            <p className="mb-video__channel">
              <span className="mb-video__logo">
                <Image src={showcase.logoSrc} alt="" width={40} height={40} />
              </span>
              {showcase.channel}
              <span className="mb-video__subscribe">Subscribe</span>
            </p>
          </div>
          <div className="mb-video__next" aria-hidden="true">
            {showcase.upNext.map((src) => (
              <span key={src} className="mb-video__item">
                <span className="mb-video__thumb">
                  <Image src={src} alt="" fill sizes="8rem" />
                </span>
                <span className="mb-video__lines">
                  <span className="mb-line mb-line--title" />
                  <span className="mb-line mb-line--short" />
                </span>
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export function MarketingBrowser({ slides, index }: MarketingBrowserProps) {
  const active = slides[index].marketing.showcase;

  return (
    <figure className="edge-showcase edge-showcase--marketing">
      <div className="edge-showcase__bar" aria-hidden="true">
        <span className="edge-showcase__lights">
          <span />
          <span />
          <span />
        </span>
        <span className="edge-showcase__address">{active.address}</span>
      </div>
      <div className="edge-showcase__screen mb-screen">
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === index;
          return (
            <div
              key={slide.id}
              className="mb-page"
              data-kind={slide.marketing.showcase.kind}
              data-active={isActive}
              aria-hidden={!isActive}
            >
              <Page showcase={slide.marketing.showcase} />
            </div>
          );
        })}
      </div>
      <figcaption className="edge-showcase__caption">
        Marketing by StratEdge: <strong>{active.caption}</strong>
      </figcaption>
    </figure>
  );
}
