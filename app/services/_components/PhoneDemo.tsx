"use client";

import Link from "next/link";
import { createElement, useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryFull,
  Check,
  ChevronLeft,
  LayoutDashboard,
  LayoutGrid,
  ListChecks,
  Signal,
  Sparkles,
  Tag,
  Wifi,
  SendHorizontal,
} from "lucide-react";
import type { Faq, Item } from "@/types/servicePage.types";
import { industryIcon, serviceIcon, tierIcon } from "@/app/services/_services/icons.service";
import { IndustryApp } from "@/app/services/_components/IndustryApps";
import type { DemoIndustry } from "@/app/services/_types/industry.types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Tab = "home" | "apps" | "process" | "pricing" | "assist";

const hues = ["#2fbf71", "#2f7cf6", "#9744a6", "#ff7a3d", "#fb315c", "#12a3b8", "#c78cfa"];
const indHues = ["#fb315c", "#2f7cf6", "#9744a6", "#ff7a3d", "#12a3b8", "#2fbf71"];
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** "Cross-Platform App Development" → "Cross-Platform", "Business & Enterprise App Development" → "Enterprise". */
function shortName(t: string) {
  let s = t.replace(/ Mobile App Development$/, "").replace(/ App Development$/, "").replace(/^Mobile App /, "");
  if (s.includes("& ")) s = s.split("& ").pop()!;
  return s;
}

type Props = { services: Item[]; steps: Item[]; pricing: Item[]; faq: Faq[]; benefits: Item[]; industries: DemoIndustry[]; cta: string };

/**
 * A working mobile app inside a phone (like a live product demo):
 * industry-themed dashboard that auto-switches, tappable feature tiles with a bottom sheet,
 * a tab bar (Home · Apps · Process · Pricing · Assist) and zoom-open service apps. Industries auto-switch; visitors do all the tapping.
 */
export function PhoneDemo({ services, steps, pricing, faq, benefits, industries, cta }: Props) {
  const [tab, setTab] = useState<Tab>("home");
  const [ind, setInd] = useState(0);
  const [svc, setSvc] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [note, setNote] = useState<number | null>(null);
  const [qi, setQi] = useState(0);
  const [typed, setTyped] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const reduce = usePrefersReducedMotion();
  const I = industries[ind];
  const accent = indHues[ind % indHues.length];

  const openSvc = useCallback((i: number, el?: HTMLElement | null) => {
    const scr = screenRef.current;
    if (el && scr) {
      const a = el.getBoundingClientRect();
      const b = scr.getBoundingClientRect();
      setOrigin({ x: ((a.left + a.width / 2 - b.left) / b.width) * 100, y: ((a.top + a.height / 2 - b.top) / b.height) * 100 });
    }
    setClosing(false);
    setSvc(i);
  }, []);
  const closeSvc = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setSvc(null);
      setClosing(false);
    }, 380);
  }, []);
  const goTab = useCallback((t: Tab) => {
    setSvc(null);
    setTab(t);
  }, []);

  // insight notifications drop in from the top every few seconds
  useEffect(() => {
    if (reduce) return;
    let k = 0;
    let hide = 0;
    const id = window.setInterval(() => {
      setNote(k++ % benefits.length);
      hide = window.setTimeout(() => setNote(null), 3200);
    }, 7500);
    return () => {
      clearInterval(id);
      clearTimeout(hide);
    };
  }, [reduce, benefits.length]);

  // assistant: types the answer, then moves on
  const answer = faq[qi].a;
  useEffect(() => {
    if (reduce || tab !== "assist") return;
    const id = window.setInterval(() => setTyped((t) => Math.min(answer.length, t + 3)), 26);
    return () => clearInterval(id);
  }, [qi, answer.length, reduce, tab]);
  useEffect(() => {
    if (reduce || tab !== "assist" || typed < answer.length) return;
    const id = window.setTimeout(() => {
      setQi((v) => (v + 1) % faq.length);
      setTyped(0);
    }, 3800);
    return () => clearTimeout(id);
  }, [typed, answer.length, faq.length, reduce, tab]);
  const ask = (i: number) => {
    setQi(i);
    setTyped(0);
  };

  // industries auto-switch (like the ERP demo); paused while the visitor is using the phone
  useEffect(() => {
    if (reduce) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.35 });
    if (stageRef.current) io.observe(stageRef.current);
    const id = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < pausedUntil.current) return;
      setSvc(null);
      setTab("home");
      setInd((v) => (v + 1) % industries.length);
    }, 8200);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [reduce, industries.length]);

  // any interaction holds the current industry for 15s
  const hold = useCallback(() => {
    pausedUntil.current = Date.now() + 15000;
  }, []);
  const pickIndustry = (i: number) => {
    hold();
    goTab("home");
    setInd(i);
  };

  // cursor tilt
  useEffect(() => {
    const el = stageRef.current;
    if (!el || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width - 0.5) * 16).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-((e.clientY - b.top) / b.height - 0.5) * 10).toFixed(2)}deg`);
    };
    const leave = () => {
      el.style.setProperty("--ry", "-8deg");
      el.style.setProperty("--rx", "4deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  const tabs: [Tab, string, typeof LayoutDashboard][] = [
    ["home", "Home", LayoutDashboard],
    ["apps", "Apps", LayoutGrid],
    ["process", "Process", ListChecks],
    ["pricing", "Pricing", Tag],
    ["assist", "Assist", Sparkles],
  ];

  return (
    <div className="sv-live">
      {/* industry switcher (auto-switches, clickable) */}
      <div className="sv-live__chips" role="tablist" aria-label="Industries">
        {industries.map((d, i) => (
          <button key={d.title} type="button" role="tab" aria-selected={ind === i} className={ind === i ? "is-on" : ""} style={css({ "--c": indHues[i % indHues.length] })} onClick={() => pickIndustry(i)}>
            {createElement(industryIcon(d.title), { "aria-hidden": true })}
            {d.short}
            <i className="sv-live__timer" key={ind === i ? `t${ind}` : "x"} />
          </button>
        ))}
      </div>

      <div className="sv-live__grid">
        {/* left: what the app is showing */}
        <article className="sv-live__info" key={ind} style={css({ "--c": accent })}>
          <span className="sv-live__icon">{createElement(industryIcon(I.title), { "aria-hidden": true })}</span>
          <h3 className="font-heading">{I.title}</h3>
          <p>{I.body}</p>
          <ul>
            {I.features.map((f, k) => (
              <li key={f} style={css({ "--k": k })}>
                <span className="sv-tick">
                  <Check aria-hidden />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </article>

        {/* the phone */}
        <div className="sv-phone-stage" ref={stageRef}>
          <div className="sv-phone" role="group" aria-label="Interactive mobile app demo" onPointerDown={hold} style={css({ "--acc": accent })}>
            <span className="sv-phone__btn sv-phone__btn--a" aria-hidden="true" />
            <span className="sv-phone__btn sv-phone__btn--b" aria-hidden="true" />
            <span className="sv-phone__btn sv-phone__btn--c" aria-hidden="true" />
            <div className="sv-phone__screen sv-phone__screen--app" ref={screenRef}>
              <div className="sv-phone__status is-dark">
                <span>9:41</span>
                <span className="sv-phone__island" aria-hidden="true" />
                <span className="sv-phone__sys" aria-hidden="true">
                  <Signal />
                  <Wifi />
                  <BatteryFull />
                </span>
              </div>

              {/* ── HOME: an industry-specific, interactive app ── */}
              {tab === "home" ? (
                <div className="sv-dash ia" key={`home-${ind}`} data-lenis-prevent>
                  <div className="sv-dash__top">
                    <span className="sv-dash__logo">{createElement(industryIcon(I.title), { "aria-hidden": true })}</span>
                    <strong>{I.short}</strong>
                    <i className="sv-dash__live" aria-hidden="true" />
                  </div>
                  <IndustryApp short={I.short} features={I.features} />
                </div>
              ) : null}

              {note !== null && tab === "home" && svc === null ? (
                <button type="button" key={`n-${note}`} className="sv-note" onClick={() => setNote(null)}>
                  <span className="sv-note__icon" aria-hidden="true" />
                  <span className="sv-note__text">
                    <strong>{benefits[note].title}</strong>
                    <span>{benefits[note].body}</span>
                  </span>
                </button>
              ) : null}

              {/* ── APPS: service app grid ── */}
              {tab === "apps" ? (
                <div className="sv-tabview sv-tabview--apps" key="apps">
                  <h4 className="font-heading">Apps</h4>
                  <div className="sv-phone__grid">
                    {services.map((s, i) => (
                      <button key={s.title} type="button" className="sv-app" data-ghost={`app-${i}`} style={css({ "--hue": hues[i % hues.length], "--i": i })} onClick={(e) => openSvc(i, e.currentTarget)} aria-label={s.title}>
                        <span className="sv-app__icon">{createElement(serviceIcon("mobile", i), { "aria-hidden": true })}</span>
                        <span className="sv-app__name">{shortName(s.title)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* ── PROCESS ── */}
              {tab === "process" ? (
                <div className="sv-tabview" key="process" data-lenis-prevent>
                  <h4 className="font-heading">Process</h4>
                  <ol className="sv-appview__steps">
                    {steps.map((s, i) => (
                      <li key={s.title} style={css({ "--i": i })}>
                        <span className="sv-appview__tick">
                          <Check aria-hidden />
                        </span>
                        <div>
                          <strong>{s.title}</strong>
                          <span>{s.body}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {/* ── PRICING ── */}
              {tab === "pricing" ? (
                <div className="sv-tabview" key="pricing" data-lenis-prevent>
                  <h4 className="font-heading">Pricing</h4>
                  <ul className="sv-appview__tiers">
                    {pricing.map((p, i) => (
                      <li key={p.title} style={css({ "--i": i, "--hue": hues[i % hues.length] })}>
                        <span className="sv-appview__ti">{createElement(tierIcon(i), { "aria-hidden": true })}</span>
                        <div>
                          <strong>{p.title}</strong>
                          <span>{p.body}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* ── ASSIST: an assistant that answers questions from the FAQ ── */}
              {tab === "assist" ? (
                <div className="sv-tabview ia-assist" key="assist">
                  <div className="ia-assist__head">
                    <span className="ia-assist__av">
                      <Sparkles aria-hidden />
                    </span>
                    <div>
                      <strong>Assist</strong>
                      <span>
                        <i className="sv-dash__live" aria-hidden="true" /> {I.short}
                      </span>
                    </div>
                  </div>
                  <div className="ia-assist__log" data-lenis-prevent>
                    <div className="erp-msg erp-msg--q" key={`q-${qi}`}>
                      {faq[qi].q}
                    </div>
                    <div className="erp-msg erp-msg--a ia-assist__a" key={`a-${qi}`}>
                      {reduce ? answer : answer.slice(0, typed)}
                      {!reduce && typed < answer.length ? <i className="erp-caret" /> : null}
                    </div>
                  </div>
                  <div className="ia-assist__sugg">
                    {faq.map((f, i) =>
                      i !== qi && i < 5 ? (
                        <button key={f.q} type="button" data-ghost={i === (qi + 1) % faq.length ? "sugg" : undefined} onClick={() => ask(i)}>
                          {f.q}
                        </button>
                      ) : null,
                    )}
                  </div>
                  <div className="ia-assist__input" aria-hidden="true">
                    <span>{cta}</span>
                    <SendHorizontal />
                  </div>
                </div>
              ) : null}

              {/* opened service app (zooms out of its icon) */}
              {svc !== null ? (
                <div className={`sv-appview ${closing ? "is-closing" : ""}`} style={css({ "--ox": `${origin.x}%`, "--oy": `${origin.y}%`, "--hue": hues[svc % hues.length] })}>
                  <div className="sv-appview__bar">
                    <button type="button" data-ghost="back" onClick={closeSvc} aria-label="Back">
                      <ChevronLeft aria-hidden />
                    </button>
                    <span>{shortName(services[svc].title)}</span>
                  </div>
                  <div className="sv-appview__body" data-lenis-prevent>
                    <div className="sv-appview__hero">
                      <span className="sv-appview__big">{createElement(serviceIcon("mobile", svc), { "aria-hidden": true })}</span>
                    </div>
                    <h4 className="font-heading">{services[svc].title}</h4>
                    <p>{services[svc].body}</p>
                    <Link href="/contact" className="sv-appview__cta">
                      {cta} <ArrowRight aria-hidden />
                    </Link>
                  </div>
                </div>
              ) : null}

              {/* tab bar */}
              <nav className="sv-tabbar" aria-label="App tabs">
                {tabs.map(([k, label, Icon]) => (
                  <button key={k} type="button" data-ghost={`tab-${k}`} className={tab === k && svc === null ? "is-on" : ""} onClick={() => goTab(k)} aria-label={label}>
                    <Icon aria-hidden />
                    <span>{label}</span>
                  </button>
                ))}
              </nav>

            </div>
          </div>
          <div className="sv-phone-shadow" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
