"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MessageCircleQuestion, Search, Sparkles, X } from "lucide-react";
import type { Faq } from "@/types/servicePage.types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";


/** Wraps every occurrence of the search words in <mark>. */
function Hl({ text, q }: { text: string; q: string }) {
  const words = q.trim().toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return <>{text}</>;
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {/* split() with a capture group puts the matches at the odd indexes */}
      {text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

type Turn = { i: number; id: number };

/**
 * FAQ as a live conversation: searchable question list on the left, a chat thread on the right
 * where each question gets a typing indicator and a typed-out answer, plus related quick replies.
 * All answers stay in the HTML for search engines.
 */
export function FaqChat({ items, cta, name }: { items: Faq[]; cta: string; name: string }) {
  const [q, setQ] = useState("");
  const [thread, setThread] = useState<Turn[]>([{ i: 0, id: 0 }]);
  const [typed, setTyped] = useState(Number.MAX_SAFE_INTEGER);
  const [thinking, setThinking] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const reduce = usePrefersReducedMotion();

  const last = thread[thread.length - 1];
  const lastAnswer = items[last.i].a;
  const asked = useMemo(() => new Set(thread.map((t) => t.i)), [thread]);

  const filtered = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return items.map((f, i) => ({ f, i })).filter(({ f }) => words.every((w) => (f.q + " " + f.a).toLowerCase().includes(w)));
  }, [items, q]);

  // typing indicator → typed answer
  useEffect(() => {
    if (!thinking) return;
    const id = window.setTimeout(() => {
      setThinking(false);
      setTyped(0);
    }, 650);
    return () => clearTimeout(id);
  }, [thinking]);
  useEffect(() => {
    if (thinking || typed >= lastAnswer.length) return;
    const id = window.setInterval(() => setTyped((t) => Math.min(lastAnswer.length, t + 4)), 18);
    return () => clearInterval(id);
  }, [thinking, typed, lastAnswer.length]);

  // keep the newest message in view (inside the chat only — never scrolls the page).
  // The log does not take wheel or touch scrolling, so the page never gets stuck on it;
  // when an answer is taller than the log, its question stays at the top.
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    const qs = el.querySelectorAll<HTMLElement>(".fq__msg--q");
    const lastQ = qs[qs.length - 1];
    const bottom = el.scrollHeight - el.clientHeight;
    const top = lastQ ? Math.min(bottom, lastQ.offsetTop - 16) : bottom;
    el.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, [thread, typed, thinking, reduce]);

  const ask = (i: number) => {
    if (thinking) return;
    setThread((t) => [...t.slice(-5), { i, id: nextId.current++ }]);
    if (reduce) {
      setTyped(Number.MAX_SAFE_INTEGER);
      return;
    }
    setThinking(true);
    setTyped(0);
  };

  // up to 3 related questions not yet asked
  const related = items
    .map((f, i) => ({ f, i }))
    .filter(({ i }) => !asked.has(i))
    .slice(0, 3);

  return (
    <div className="fq" data-reveal>
      {/* question list */}
      <div className="fq__list">
        <label className="fq__search">
          <Search aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" aria-label="Search frequently asked questions" />
          {q ? (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search">
              <X aria-hidden />
            </button>
          ) : null}
        </label>
        <ul className="fq__qs">
          {filtered.map(({ f, i }, k) => (
            <li key={f.q} style={{ "--k": k } as React.CSSProperties}>
              <button type="button" className={`${last.i === i ? "is-on" : ""} ${asked.has(i) ? "is-asked" : ""}`} onClick={() => ask(i)}>
                <MessageCircleQuestion aria-hidden />
                <span>
                  <Hl text={f.q} q={q} />
                </span>
                <ArrowRight className="fq__go" aria-hidden />
              </button>
            </li>
          ))}
          {!filtered.length ? <li className="fq__none">No matching questions — ask us directly.</li> : null}
        </ul>
      </div>

      {/* conversation */}
      <div className="fq__chat">
        <div className="fq__head">
          <span className="fq__av">
            <Sparkles aria-hidden />
          </span>
          <div>
            <strong>StratEdge Solutions</strong>
            <span>
              <i className="fq__dot" /> {name}
            </span>
          </div>
        </div>
        <div className="fq__log" ref={log} aria-live="polite">
          {thread.map((t, n) => {
            const isLast = n === thread.length - 1;
            const a = items[t.i].a;
            return (
              <Fragment key={t.id}>
                <div className="fq__msg fq__msg--q">{items[t.i].q}</div>
                {isLast && thinking ? (
                  <div className="fq__msg fq__msg--a fq__typing" aria-label="Typing">
                    <i />
                    <i />
                    <i />
                  </div>
                ) : (
                  <div className="fq__msg fq__msg--a">
                    {isLast ? a.slice(0, typed) : a}
                    {isLast && typed < a.length ? <i className="fq__caret" /> : null}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
        <div className="fq__foot">
          {related.length ? (
            <div className="fq__sugg">
              {related.map(({ f, i }) => (
                <button key={f.q} type="button" onClick={() => ask(i)}>
                  {f.q}
                </button>
              ))}
            </div>
          ) : null}
          <Link href="/contact" className="fq__cta">
            {cta} <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>

      {/* every answer stays in the HTML for search engines */}
      <dl className="sv-sr">
        {items.map((f) => (
          <Fragment key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
