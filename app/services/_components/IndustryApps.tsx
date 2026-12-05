"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarCheck,
  Check,
  Cog,
  HeartPulse,
  MapPin,
  Play,
  Plus,
  Rocket,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
type P = { f: string[] };

/* ───────── Healthcare: book an appointment, patient chat ───────── */
function Health({ f }: P) {
  const days = ["M", "T", "W", "T", "F", "S"];
  const slots = ["09:00", "10:30", "12:00", "16:00"];
  const [day, setDay] = useState(2);
  const [slot, setSlot] = useState(1);
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    if (!booked) return;
    const id = window.setTimeout(() => setBooked(false), 2600);
    return () => clearTimeout(id);
  }, [booked]);
  return (
    <>
      <div className="ia-hero ia-hero--health">
        <HeartPulse className="ia-hero__icon ia-beat" aria-hidden />
        <span>{f[2]}</span>
        <svg className="ia-wave" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
          <path className="ia-ecg" d="M0 22 H50 L58 22 L64 8 L72 34 L80 14 L86 22 H130 L136 22 L142 6 L150 36 L158 16 L164 22 H200" />
        </svg>
      </div>
      <h5 className="ia-h">{f[0]}</h5>
      <div className="ia-days">
        {days.map((d, i) => (
          <button key={i} type="button" className={day === i ? "is-on" : ""} onClick={() => setDay(i)}>
            {d}
          </button>
        ))}
      </div>
      <div className="ia-slots">
        {slots.map((t, i) => (
          <button key={t} type="button" className={slot === i ? "is-on" : ""} onClick={() => setSlot(i)}>
            {t}
          </button>
        ))}
      </div>
      <button type="button" data-ghost="primary" className={`ia-cta ${booked ? "is-done" : ""}`} onClick={() => setBooked(true)}>
        {booked ? <Check aria-hidden /> : <CalendarCheck aria-hidden />}
        {f[0]}
      </button>
      <h5 className="ia-h">{f[1]}</h5>
      <div className="ia-chat">
        <span className="ia-bub ia-bub--in" />
        <span className="ia-bub ia-bub--out" />
        <span className="ia-typing">
          <i />
          <i />
          <i />
        </span>
      </div>
    </>
  );
}

/* ───────── Retail: add to cart (flying item), checkout ───────── */
function Retail({ f }: P) {
  const [cart, setCart] = useState(0);
  const [fly, setFly] = useState<number | null>(null);
  const [ok, setOk] = useState(false);
  const add = (i: number) => {
    setCart((c) => c + 1);
    setFly(i);
    window.setTimeout(() => setFly(null), 700);
  };
  useEffect(() => {
    if (!ok) return;
    const id = window.setTimeout(() => {
      setOk(false);
      setCart(0);
    }, 2400);
    return () => clearTimeout(id);
  }, [ok]);
  return (
    <>
      <div className="ia-search">
        <Search aria-hidden />
        <i />
        <span className={`ia-bag ${cart ? "is-bump" : ""}`} key={cart}>
          <ShoppingBag aria-hidden />
          {cart ? <b>{cart}</b> : null}
        </span>
      </div>
      <h5 className="ia-h">{f[0]}</h5>
      <div className="ia-shop">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="ia-prod" style={css({ "--k": i })}>
            <span className="ia-prod__img" />
            <em />
            <u />
            <button type="button" data-ghost={i === 0 ? "primary" : undefined} onClick={() => add(i)} aria-label={f[0]}>
              <Plus aria-hidden />
            </button>
            {fly === i ? <i className="ia-fly" /> : null}
          </div>
        ))}
      </div>
      <button type="button" className="ia-cart" onClick={() => cart && setOk(true)}>
        <ShoppingBag aria-hidden />
        <span>{f[1]}</span>
        <b>{cart}</b>
      </button>
      {ok ? (
        <div className="ia-success">
          <span>
            <Check aria-hidden />
          </span>
          <strong>{f[2]}</strong>
        </div>
      ) : null}
    </>
  );
}

/* ───────── Education: lessons you can complete, progress ring ───────── */
function Education({ f }: P) {
  const [done, setDone] = useState<boolean[]>([true, false, false]);
  const n = done.filter(Boolean).length;
  useEffect(() => {
    if (n < 3) return;
    const id = window.setTimeout(() => setDone([true, false, false]), 2600);
    return () => clearTimeout(id);
  }, [n]);
  const next = done.findIndex((d) => !d);
  return (
    <>
      <div className="ia-hero ia-hero--edu">
        <BookOpen className="ia-hero__icon" aria-hidden />
        <span>{f[0]}</span>
        <span className="ia-ring" style={css({ "--p": Math.round((n / 3) * 100) })} />
      </div>
      <h5 className="ia-h">{f[1]}</h5>
      <div className="ia-lessons">
        {f.map((t, i) => (
          <button
            key={t}
            type="button"
            data-ghost={i === next ? "primary" : undefined}
            className={done[i] ? "is-done" : ""}
            onClick={() => setDone((d) => d.map((x, k) => (k === i ? !x : x)))}
          >
            <span className="ia-lessons__play">{done[i] ? <Check aria-hidden /> : <Play aria-hidden />}</span>
            <span className="ia-lessons__t">{t}</span>
            <span className="ia-lessons__bar">
              <i style={css({ "--w": done[i] ? "100%" : "18%" })} />
            </span>
          </button>
        ))}
      </div>
      <h5 className="ia-h">{f[2]}</h5>
      <div className="ia-chat">
        <span className="ia-bub ia-bub--in" />
        <span className="ia-typing">
          <i />
          <i />
          <i />
        </span>
      </div>
    </>
  );
}

/* ───────── Manufacturing: conveyor line, machine switches, gauge ───────── */
function Manufacturing({ f }: P) {
  const [on, setOn] = useState<boolean[]>([true, true, false]);
  return (
    <>
      <div className="ia-line">
        <Cog className="ia-gear" aria-hidden />
        <span className="ia-belt">
          {[0, 1, 2, 3].map((k) => (
            <i key={k} style={css({ "--k": k })} />
          ))}
        </span>
        <Cog className="ia-gear ia-gear--b" aria-hidden />
        <span className="ia-line__t">{f[0]}</span>
      </div>
      <div className="ia-machines">
        {f.map((t, i) => (
          <button key={t} type="button" data-ghost={i === 2 ? "primary" : undefined} className={on[i] ? "is-on" : ""} onClick={() => setOn((o) => o.map((x, k) => (k === i ? !x : x)))}>
            <Cog className="ia-machines__cog" aria-hidden />
            <span>{t}</span>
            <i className="ia-switch" />
          </button>
        ))}
      </div>
      <h5 className="ia-h">{f[1]}</h5>
      <div className="ia-gauge">
        <i />
      </div>
    </>
  );
}

/* ───────── Logistics: truck on a live map, delivery timeline ───────── */
function Logistics({ f }: P) {
  const steps = [f[2], f[1], f[0]];
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setAt((v) => (v + 1) % (steps.length + 1)), 1800);
    return () => clearInterval(id);
  }, [steps.length, run]);
  return (
    <>
      <div className="ia-map">
        <svg className="ia-map__svg" viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true">
          <path className="ia-route" d="M18 92 C60 92 50 40 96 46 S150 82 182 20" />
        </svg>
        <MapPin className="ia-pin ia-pin--a" aria-hidden />
        <MapPin className="ia-pin ia-pin--b" aria-hidden />
        <span className="ia-truck" key={run}>
          <Truck aria-hidden />
        </span>
      </div>
      <h5 className="ia-h">{f[0]}</h5>
      <ol className="ia-steps">
        {steps.map((t, i) => (
          <li key={t} className={i < at ? "is-done" : i === at ? "is-on" : ""}>
            <i>{i < at ? <Check aria-hidden /> : null}</i>
            {t}
          </li>
        ))}
      </ol>
      <button
        type="button"
        data-ghost="primary"
        className="ia-cta"
        onClick={() => {
          setAt(0);
          setRun((r) => r + 1);
        }}
      >
        <Truck aria-hidden />
        {f[2]}
      </button>
    </>
  );
}

/* ───────── Startups & SMEs: launch, growth chart, feature switches ───────── */
function Startup({ f }: P) {
  const [on, setOn] = useState<boolean[]>([true, false, true]);
  return (
    <>
      <div className="ia-hero ia-hero--launch">
        <Rocket className="ia-rocket" aria-hidden />
        <i className="ia-flame" />
        <svg className="ia-wave" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path className="ia-grow" d="M0 54 L30 48 L55 50 L80 38 L105 40 L130 26 L155 28 L200 6" />
        </svg>
        <span>{f[2]}</span>
      </div>
      <div className="ia-machines">
        {f.map((t, i) => (
          <button key={t} type="button" data-ghost={i === 1 ? "primary" : undefined} className={on[i] ? "is-on" : ""} onClick={() => setOn((o) => o.map((x, k) => (k === i ? !x : x)))}>
            <Rocket className="ia-machines__cog ia-machines__cog--still" aria-hidden />
            <span>{t}</span>
            <i className="ia-switch" />
          </button>
        ))}
      </div>
    </>
  );
}

const apps: Record<string, (p: P) => React.ReactElement> = {
  Healthcare: Health,
  "Retail & E-commerce": Retail,
  Education: Education,
  Manufacturing: Manufacturing,
  Logistics: Logistics,
  "Startups & SMEs": Startup,
};

/** The industry-specific, interactive app shown on the phone's Home tab. */
export function IndustryApp({ short, features }: { short: string; features: string[] }) {
  const App = apps[short] ?? Startup;
  return <App f={features} />;
}
