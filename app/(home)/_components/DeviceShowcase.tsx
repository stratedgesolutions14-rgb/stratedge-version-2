"use client";

import { useRef, type CSSProperties } from "react";
import { Check, Code, Lock, Search, Smartphone, TrendingUp } from "lucide-react";
import { useCycle } from "@/app/(home)/_hooks/useCycle";
import type { HomeAboutDemo, HomeLink } from "@/app/(home)/_types/home.types";

const MODES = ["web", "app", "seo"] as const;
const ICONS = { web: Code, app: Smartphone, seo: Search };

/** `--d` for a staggered entrance. */
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/**
 * A 3D device that becomes each service in turn and plays a short demo of
 * it: a browser loading a website, a phone ticking through project steps,
 * then a search whose StratEdge result climbs to the top. It
 * spins as it changes shape. The tabs below pick one; the current tab shows
 * the service's name. It changes every few seconds while on screen (never on
 * its own with reduced motion).
 */
export function DeviceShowcase({ services, demo }: { services: HomeLink[]; demo: HomeAboutDemo }) {
  const ref = useRef<HTMLDivElement>(null);
  const { index, changes, select } = useCycle(ref, MODES.length, 7000);
  const mode = MODES[index];

  return (
    <div ref={ref} className="device" data-mode={mode}>
      <div className="device__stage" aria-hidden="true">
        <div className="device__spin" style={{ "--spins": changes } as CSSProperties}>
          <div className="device__body">
            <div className="scr scr--web" data-on={mode === "web" || undefined}>
              <div className="web__bar">
                <i />
                <i />
                <i />
                <span className="web__url">
                  <Lock />
                  <span className="type" style={{ "--chars": demo.domain.length } as CSSProperties}>
                    {demo.domain}
                  </span>
                </span>
              </div>
              <span className="web__load" />
              <div className="web__page">
                <nav className="web__nav rise" style={d(0)}>
                  <b className="web__logo">
                    <i />
                    StratEdge
                  </b>
                  {demo.siteLinks.map((link) => (
                    <span key={link}>{link}</span>
                  ))}
                </nav>
                <div className="web__hero">
                  <div className="web__copy">
                    {demo.headline.map((line, i) => (
                      <strong key={line} className="web__title rise" style={d(i + 1)}>
                        {line}
                      </strong>
                    ))}
                    <p className="web__text rise" style={d(3)}>
                      {demo.siteText}
                    </p>
                    <span className="web__btn rise" style={d(4)}>
                      {demo.siteCta}
                    </span>
                  </div>
                  <span className="web__art rise" style={d(3)}>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="web__cards">
                  {[Code, Smartphone, Search].map((Icon, i) => (
                    <span key={i} className="rise" style={d(5 + i)}>
                      <Icon />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="scr scr--app" data-on={mode === "app" || undefined}>
              <div className="app__status">
                <span>9:41</span>
                <span className="app__island" />
                <span className="app__signal">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <p className="app__hello rise" style={d(0)}>
                Your project
              </p>
              <strong className="app__title rise" style={d(1)}>
                {demo.appTitle}
              </strong>
              <div className="app__progress rise" style={d(2)}>
                <span />
              </div>
              <ol className="app__steps">
                {demo.appSteps.map((step, i) => (
                  <li key={step} className="rise" style={{ "--d": 3 + i, "--s": i } as CSSProperties}>
                    <span className="app__check">
                      <Check />
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="app__tabs">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="scr scr--seo" data-on={mode === "seo" || undefined}>
              <div className="seo__search">
                <Search />
                <span className="type" style={{ "--chars": demo.query.length } as CSSProperties}>
                  {demo.query}
                </span>
              </div>
              <div className="seo__results">
                <div className="seo__result seo__result--ours">
                  <span className="seo__rank">#1</span>
                  <small>{demo.domain}</small>
                  <b>{demo.result.title}</b>
                  <span>{demo.result.text}</span>
                </div>
                {[0, 1].map((n) => (
                  <div key={n} className="seo__result seo__result--other">
                    <span className="ln ln--s ln--dim" />
                    <span className="ln ln--l" />
                    <span className="ln ln--m ln--dim" />
                  </div>
                ))}
              </div>
              <div className="seo__traffic">
                <span>
                  <TrendingUp /> Organic traffic
                </span>
                <svg className="seo__chart" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <polyline points="0,36 16,31 30,33 46,22 62,19 78,10 100,3" pathLength={1} />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <span className="device__shadow" />
      </div>

      <div className="device__tabs" role="group" aria-label="Service demos">
        {services.map((service, i) => {
          const Icon = ICONS[MODES[i]];
          return (
            <button
              key={service.href}
              type="button"
              className="device__tab"
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon aria-hidden="true" />
              <span>{service.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
