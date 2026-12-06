"use client";

import { createElement, useCallback, useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Bell,
  Boxes,
  Check,
  ClipboardList,
  Factory,
  Landmark,
  LayoutDashboard,
  Search,
  SendHorizontal,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import type { Faq, Item } from "@/types/servicePage.types";
import { industryIcon } from "@/app/services/_services/icons.service";
import type { ErpIndustry } from "@/app/services/_types/industry.types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const modIcons: LucideIcon[] = [Landmark, Boxes, TrendingUp, ShoppingCart, Factory, UserCog, ClipboardList, BarChart3];
const hues = ["#fb315c", "#38d6ff", "#ffc857", "#c78cfa", "#ff7a3d", "#2fbf71", "#9744a6", "#2f7cf6"];
const indHues = ["#ff7a3d", "#ffc857", "#fb315c", "#2fbf71", "#c78cfa", "#38d6ff"];
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** "Finance & Accounting Management" → "Finance & Accounting". */
const modName = (t: string) => t.replace(/ Management$/, "");

/** First sentence of a module description → its listed items ("Manage A, B, and C." → [A, B, C]). */
function modItems(body: string) {
  const first = body.split(". ")[0].replace(/\.$/, "");
  const rest = first.split(" ").slice(1).join(" ").split(/ through | across /)[0];
  return rest
    .split(", ")
    .map((x) => x.replace(/^and /, "").trim())
    .filter(Boolean)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1))
    .slice(0, 6);
}

type Props = { modules: Item[]; industries: ErpIndustry[]; benefits: Item[]; flow: string[]; faq: Faq[]; name: string };

/** A live ERP dashboard in a browser window: industry auto-switch, clickable module sidebar, live widgets and an assistant that answers FAQs. */
export function ErpDemo({ modules, industries, benefits, flow, faq, name }: Props) {
  const [ind, setInd] = useState(0);
  const [view, setView] = useState<number | null>(null);
  const [insight, setInsight] = useState(0);
  const [flowAt, setFlowAt] = useState(0);
  const [qi, setQi] = useState(0);
  const [typed, setTyped] = useState(0);
  const pausedUntil = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const I = industries[ind];
  const accent = indHues[ind % indHues.length];
  const answer = faq[qi].a;

  // auto: industries, insights feed, workflow highlight, assistant Q&A
  useEffect(() => {
    if (reduce) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.25 });
    if (box.current) io.observe(box.current);
    const tick = (fn: () => void) => () => {
      if (visible && !document.hidden && Date.now() > pausedUntil.current) fn();
    };
    const a = window.setInterval(tick(() => {
      setView(null);
      setInd((v) => (v + 1) % industries.length);
    }), 9000);
    const b = window.setInterval(() => visible && setInsight((v) => (v + 1) % benefits.length), 3400);
    const c = window.setInterval(() => visible && setFlowAt((v) => (v + 1) % flow.length), 1500);
    return () => {
      io.disconnect();
      clearInterval(a);
      clearInterval(b);
      clearInterval(c);
    };
  }, [reduce, industries.length, benefits.length, flow.length]);

  // assistant types its answer…
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setTyped((t) => Math.min(answer.length, t + 3)), 28);
    return () => clearInterval(id);
  }, [qi, answer.length, reduce]);
  // …then moves on to the next question
  useEffect(() => {
    if (reduce || typed < answer.length) return;
    const id = window.setTimeout(() => {
      setQi((v) => (v + 1) % faq.length);
      setTyped(0);
    }, Date.now() < pausedUntil.current ? 9000 : 4000);
    return () => clearTimeout(id);
  }, [typed, answer.length, faq.length, reduce]);

  const hold = useCallback(() => {
    pausedUntil.current = Date.now() + 15000;
  }, []);
  const pickInd = (i: number) => {
    hold();
    setView(null);
    setInd(i);
  };
  const pickMod = (i: number | null) => {
    hold();
    setView(i);
  };
  const ask = (i: number) => {
    hold();
    setQi(i);
    setTyped(0);
  };

  const shown = reduce ? answer : answer.slice(0, typed);
  const mod = view !== null ? modules[view] : null;

  return (
    <div className="erp-live" ref={box}>
      <div className="sv-live__chips erp-live__chips" role="tablist" aria-label="Industries">
        {industries.map((d, i) => (
          <button key={d.title} type="button" role="tab" aria-selected={ind === i} className={ind === i ? "is-on" : ""} style={css({ "--c": indHues[i % indHues.length] })} onClick={() => pickInd(i)}>
            {createElement(industryIcon(d.title), { "aria-hidden": true })}
            {d.short}
            <i className="sv-live__timer erp-live__timer" key={ind === i ? `t${ind}` : "x"} />
          </button>
        ))}
      </div>

      <div className="erp-win" style={css({ "--acc": accent })}>
        <div className="erp-win__bar">
          <i />
          <i />
          <i />
          <span className="erp-win__url">
            <Search aria-hidden /> {name}
          </span>
        </div>

        <div className="erp-app">
          {/* sidebar */}
          <aside className="erp-side" data-lenis-prevent>
            <button type="button" className={`erp-side__item ${view === null ? "is-on" : ""}`} onClick={() => pickMod(null)}>
              <LayoutDashboard aria-hidden />
              <span>Dashboard</span>
            </button>
            <span className="erp-side__label">Modules</span>
            {modules.map((m, i) => (
              <button key={m.title} type="button" className={`erp-side__item ${view === i ? "is-on" : ""}`} style={css({ "--c": hues[i % hues.length] })} onClick={() => pickMod(i)}>
                {createElement(modIcons[i % modIcons.length], { "aria-hidden": true })}
                <span>{modName(m.title)}</span>
              </button>
            ))}
          </aside>

          {/* main */}
          <main className="erp-main" data-lenis-prevent>
            <div className="erp-main__head">
              <span className="erp-main__logo">{createElement(industryIcon(I.title), { "aria-hidden": true })}</span>
              <div>
                <strong>{mod ? modName(mod.title) : I.title}</strong>
                <span>
                  <i className="erp-live-dot" /> {I.short}
                </span>
              </div>
              <Bell className="erp-main__bell" aria-hidden />
            </div>

            {mod === null ? (
              <div className="erp-dash" key={`d-${ind}`}>
                <div className="erp-kpis">
                  {I.features.map((f, k) => (
                    <div key={f} className="erp-kpi" style={css({ "--k": k, "--c": hues[(k * 2 + ind) % hues.length] })}>
                      <span className="erp-kpi__t">{f}</span>
                      <span className="erp-kpi__ring" />
                      <span className="erp-kpi__spark">
                        {[40, 64, 52, 78, 60, 88].map((h, j) => (
                          <b key={j} style={css({ "--h": `${h}%`, "--j": j })} />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="erp-row">
                  <div className="erp-chart">
                    <span className="erp-card__t">{modName(modules[modules.length - 1].title)}</span>
                    <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
                      <g className="erp-grid">
                        {[20, 45, 70, 95].map((y) => (
                          <line key={y} x1="0" x2="300" y1={y} y2={y} />
                        ))}
                      </g>
                      <path className="erp-area" d="M0 90 C30 80 50 60 80 66 S130 84 160 58 S220 26 250 34 S285 18 300 14 L300 110 L0 110Z" />
                      <path className="erp-line" d="M0 90 C30 80 50 60 80 66 S130 84 160 58 S220 26 250 34 S285 18 300 14" />
                      <path className="erp-line erp-line--b" d="M0 96 C40 92 60 84 90 86 S140 76 170 70 S230 56 260 50 S290 44 300 40" />
                      <circle className="erp-now" cx="250" cy="34" r="4" />
                    </svg>
                  </div>
                  <div className="erp-feed">
                    <span className="erp-card__t">
                      <Sparkles aria-hidden /> Insights
                    </span>
                    <div className="erp-feed__msg" key={insight}>
                      <strong>{benefits[insight].title}</strong>
                      <span>{benefits[insight].body}</span>
                    </div>
                    <div className="erp-feed__dots" aria-hidden="true">
                      {benefits.map((b, i) => (
                        <i key={b.title} className={i === insight ? "is-on" : ""} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="erp-flow">
                  {flow.map((f, i) => (
                    <span key={f} className={i === flowAt ? "is-on" : i < flowAt ? "is-done" : ""}>
                      <i>{i < flowAt ? <Check aria-hidden /> : null}</i>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="erp-mod" key={`m-${view}`} style={css({ "--c": hues[(view ?? 0) % hues.length] })}>
                <div className="erp-mod__top">
                  <span className="erp-mod__icon">{createElement(modIcons[(view ?? 0) % modIcons.length], { "aria-hidden": true })}</span>
                  <p>{mod.body}</p>
                </div>
                <div className="erp-table">
                  {modItems(mod.body).map((x, k) => (
                    <div key={x} className="erp-table__row" style={css({ "--k": k, "--v": `${[82, 64, 90, 48, 72, 58][k % 6]}%` })}>
                      <span className="erp-table__dot" />
                      <span className="erp-table__name">{x}</span>
                      <span className="erp-table__bar">
                        <b />
                      </span>
                      <Check className="erp-table__ok" aria-hidden />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>

          {/* assistant */}
          <aside className="erp-chat">
            <div className="erp-chat__head">
              <span className="erp-chat__av">
                <Sparkles aria-hidden />
              </span>
              <div>
                <strong>ERP Assistant</strong>
                <span>
                  <i className="erp-live-dot" /> {I.short}
                </span>
              </div>
            </div>
            <div className="erp-chat__log" data-lenis-prevent>
              <div className="erp-msg erp-msg--q" key={`q-${qi}`}>
                {faq[qi].q}
              </div>
              <div className="erp-msg erp-msg--a" key={`a-${qi}`}>
                {shown}
                {shown.length < answer.length ? <i className="erp-caret" /> : null}
              </div>
            </div>
            <div className="erp-chat__sugg">
              {faq.map((f, i) =>
                i !== qi && i < 6 ? (
                  <button key={f.q} type="button" onClick={() => ask(i)}>
                    {f.q}
                  </button>
                ) : null,
              )}
            </div>
            <div className="erp-chat__input" aria-hidden="true">
              <span>Ask about {name}…</span>
              <SendHorizontal />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
