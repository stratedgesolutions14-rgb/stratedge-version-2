"use client";

import { useEffect, useRef } from "react";
import {
  Check,
  Boxes,
  Gauge,
  Heart,
  Landmark,
  MessageCircle,
  MousePointer2,
  Play,
  ReceiptText,
  RefreshCw,
  Search,
  Send,
  Share2,
  ShoppingCart,
  ThumbsUp,
  TrendingUp,
  Truck,
  UserCog,
  Wifi,
} from "lucide-react";
import type { HeroVisualKind } from "@/types/servicePage.types";
import { brandSvg } from "@/services/brandLogos.service";
import type { Brand } from "@/types/brand.types";
import "@/components/sections/ServiceHeroVisual.css";

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
const Logo = ({ b, className }: { b: Brand; className?: string }) => <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: brandSvg[b] }} />;
const WinBar = () => (
  <div className="hv-win__bar" aria-hidden="true">
    <i />
    <i />
    <i />
    <span />
  </div>
);

/* ───────── SEO: your result climbs to the top while the search types ───────── */
function SeoScene() {
  return (
    <div className="hv-box hv-seo">
      <div className="hv-win hv-seo__win">
        <WinBar />
        <div className="hv-seo__search">
          <Search aria-hidden />
          <span className="hv-type">Search Engine Optimization</span>
        </div>
        <div className="hv-seo__list">
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className={`hv-seo__row hv-seo__row--${r}`} style={css({ "--r": r })}>
              <i />
              <span>
                <b />
                <em />
              </span>
            </div>
          ))}
          <div className="hv-seo__row is-you">
            <i />
            <span>
              <b />
              <em />
            </span>
            <TrendingUp aria-hidden />
          </div>
        </div>
      </div>
      <div className="hv-card hv-seo__graph">
        <span>Organic traffic</span>
        <svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true">
          <path className="hv-area" d="M0 46 L20 40 L36 42 L54 30 L70 32 L88 18 L104 20 L120 6 L120 50 L0 50Z" />
          <path className="hv-line" d="M0 46 L20 40 L36 42 L54 30 L70 32 L88 18 L104 20 L120 6" />
        </svg>
      </div>
      <div className="hv-seo__lens" aria-hidden="true">
        <Search />
      </div>
    </div>
  );
}

/* ───────── SOCIAL: live feed phone, orbiting platform logos, rising reactions ───────── */
function SocialScene() {
  const brands: Brand[] = ["linkedin", "facebook", "instagram", "x", "youtube"];
  const reacts = [Heart, ThumbsUp, MessageCircle, Share2, Heart, ThumbsUp];
  return (
    <div className="hv-box hv-social">
      <div className="hv-social__orbit" aria-hidden="true">
        {brands.map((b, i) => (
          <span key={b} className="hv-social__slot" style={css({ "--i": i })}>
            <Logo b={b} className="hv-social__logo" />
          </span>
        ))}
      </div>
      <div className="hv-phone hv-social__phone">
        <span className="hv-phone__island" />
        <div className="hv-social__feed">
          <div className="hv-social__stories">
            {[0, 1, 2, 3, 4].map((k) => (
              <i key={k} style={css({ "--k": k })} />
            ))}
          </div>
          {[0, 1].map((p) => (
            <div key={p} className="hv-social__post">
              <div className="hv-social__who">
                <i />
                <em />
              </div>
              <div className={`hv-social__img hv-social__img--${p}`}>{p === 0 ? <Heart className="hv-social__pop" aria-hidden /> : null}</div>
              <div className="hv-social__acts">
                <Heart className="hv-social__like" aria-hidden />
                <MessageCircle aria-hidden />
                <Send aria-hidden />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hv-social__reacts" aria-hidden="true">
        {reacts.map((R, i) => (
          <span key={i} style={css({ "--i": i })}>
            <R />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── ADS: search ad gets clicked, social ad on a phone, both feed a funnel ───────── */
function AdsScene() {
  return (
    <div className="hv-box hv-ads">
      <div className="hv-win hv-ads__serp">
        <WinBar />
        <div className="hv-seo__search">
          <Search aria-hidden />
          <span className="hv-ads__q" />
        </div>
        <div className="hv-ads__ad">
          <s>Ad</s>
          <b />
          <em />
          <em />
          <span className="hv-ads__click" />
        </div>
        <div className="hv-ads__res">
          <b />
          <em />
        </div>
        <MousePointer2 className="hv-ads__cursor" aria-hidden />
      </div>
      <div className="hv-phone hv-ads__phone">
        <span className="hv-phone__island" />
        <div className="hv-ads__post">
          <div className="hv-ads__brands">
            <Logo b="facebook" />
            <Logo b="instagram" />
          </div>
          <div className="hv-ads__img" />
          <span className="hv-ads__cta" />
        </div>
      </div>
      <svg className="hv-ads__flow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M30 40 C30 58 46 60 50 70" />
        <path d="M80 52 C78 62 56 62 50 70" />
      </svg>
      <div className="hv-ads__funnel">
        {["Reach", "Enquiries", "Sales"].map((t, i) => (
          <span key={t} style={css({ "--i": i })}>
            {t}
          </span>
        ))}
        <i className="hv-ads__coin" />
        <i className="hv-ads__coin hv-ads__coin--b" />
      </div>
    </div>
  );
}

/* ───────── VIDEO: editor with cutting preview, colour sliders, timeline + playhead ───────── */
function VideoScene() {
  return (
    <div className="hv-box hv-video">
      <div className="hv-win hv-video__ed">
        <WinBar />
        <div className="hv-video__top">
          <div className="hv-video__mon">
            <i className="hv-video__scene hv-video__scene--a" />
            <i className="hv-video__scene hv-video__scene--b" />
            <i className="hv-video__scene hv-video__scene--c" />
            <Play className="hv-video__play" aria-hidden />
            <span className="hv-video__cap" />
          </div>
          <div className="hv-video__panel">
            {[0, 1, 2].map((k) => (
              <span key={k} style={css({ "--k": k })}>
                <i />
              </span>
            ))}
          </div>
        </div>
        <div className="hv-video__tl">
          <div className="hv-video__track">
            <i style={css({ "--w": "30%" })} />
            <i style={css({ "--w": "22%" })} />
            <i style={css({ "--w": "38%" })} />
          </div>
          <div className="hv-video__track hv-video__track--b">
            <i style={css({ "--w": "40%" })} />
            <i style={css({ "--w": "28%" })} />
          </div>
          <div className="hv-video__wave">
            {Array.from({ length: 34 }).map((_, k) => (
              <b key={k} style={css({ "--k": k })} />
            ))}
          </div>
          <span className="hv-video__head" />
        </div>
      </div>
      <div className="hv-clap" aria-hidden="true">
        <span className="hv-clap__arm" />
        <span className="hv-clap__body" />
      </div>
      <div className="hv-video__reel" aria-hidden="true">
        <i />
        <span />
      </div>
    </div>
  );
}

/* ───────── BILLING: POS prints a GST receipt, card tap, PAID stamp, payment methods ───────── */
function BillingScene() {
  return (
    <div className="hv-box hv-bill">
      <div className="hv-card hv-bill__invoice">
        <b />
        {[0, 1, 2].map((k) => (
          <span key={k}>
            <em />
            <u />
          </span>
        ))}
        <strong className="hv-bill__stamp">PAID</strong>
      </div>
      <div className="hv-bill__receipt">
        <b className="hv-bill__rt" />
        {[0, 1, 2].map((k) => (
          <span key={k} className="hv-bill__line">
            <em />
            <u />
          </span>
        ))}
        {["CGST", "SGST", "IGST"].map((t) => (
          <span key={t} className="hv-bill__tax">
            {t}
            <u />
          </span>
        ))}
        <span className="hv-bill__total">
          Total
          <u />
        </span>
      </div>
      <div className="hv-bill__pos">
        <span className="hv-bill__slot" />
        <span className="hv-bill__screen">
          ₹<i />
        </span>
        <span className="hv-bill__keys">
          {Array.from({ length: 12 }).map((_, k) => (
            <i key={k} style={css({ "--k": k })} />
          ))}
        </span>
      </div>
      <div className="hv-bill__card" aria-hidden="true">
        <i />
        <Wifi className="hv-bill__nfc" />
      </div>
      <ul className="hv-bill__pay" aria-hidden="true">
        {["Cash", "UPI", "Card"].map((t, i) => (
          <li key={t} style={css({ "--i": i })}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────── ERP: the business on one dashboard, and an order flowing through it ───────── */
function ErpScene() {
  const modules = [Landmark, Boxes, TrendingUp, ShoppingCart, UserCog];
  const flow: [string, React.ComponentType<{ "aria-hidden"?: boolean }>][] = [
    ["Order", ShoppingCart],
    ["Stock", Boxes],
    ["Invoice", ReceiptText],
    ["Dispatch", Truck],
  ];
  return (
    <div className="hv-box hv-erp">
      <div className="hv-win hv-erp__dash">
        <WinBar />
        <div className="hv-erp__body">
          <span className="hv-erp__side">
            {modules.map((Icon, k) => (
              <i key={k} style={css({ "--k": k })}>
                <Icon aria-hidden />
              </i>
            ))}
          </span>
          <span className="hv-erp__main">
            <span className="hv-erp__kpis">
              {[0, 1, 2].map((k) => (
                <span key={k} className="hv-erp__kpi" style={css({ "--k": k })}>
                  <em />
                  <b />
                  <svg viewBox="0 0 60 18" preserveAspectRatio="none" aria-hidden="true">
                    <path d={["M0 15 L12 12 L24 13 L36 7 L48 8 L60 2", "M0 12 L12 14 L24 9 L36 10 L48 5 L60 4", "M0 16 L12 10 L24 11 L36 6 L48 6 L60 3"][k]} />
                  </svg>
                </span>
              ))}
            </span>
            <span className="hv-erp__chart">
              {[46, 62, 38, 74, 58, 88, 70].map((h, k) => (
                <i key={k} style={css({ "--h": `${h}%`, "--k": k })} />
              ))}
            </span>
          </span>
        </div>
      </div>
      <div className="hv-erp__flow">
        <span className="hv-erp__track" aria-hidden="true">
          <i className="hv-erp__parcel" />
        </span>
        {flow.map(([name, Icon], i) => (
          <span key={name} className="hv-erp__step" style={css({ "--i": i })}>
            <span className="hv-erp__dot">
              <Icon aria-hidden />
            </span>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── MOBILE: Android + iOS phones with apps flying across (cross-platform) ───────── */
function MobileScene() {
  const cols = ["#2fbf71", "#2f7cf6", "#9744a6", "#ff7a3d", "#fb315c", "#12a3b8", "#c78cfa", "#ffc857"];
  return (
    <div className="hv-box hv-mob">
      <div className="hv-phone hv-mob__p hv-mob__p--a">
        <span className="hv-mob__hole" />
        <div className="hv-mob__grid">
          {cols.map((c, k) => (
            <i key={k} style={css({ "--c": c, "--k": k })} />
          ))}
        </div>
        <span className="hv-mob__nav" />
      </div>
      <div className="hv-phone hv-mob__p hv-mob__p--b">
        <span className="hv-phone__island" />
        <div className="hv-mob__app">
          <span className="hv-mob__hero" />
          {[0, 1, 2].map((k) => (
            <span key={k} className="hv-mob__item" style={css({ "--k": k })}>
              <i />
              <em />
            </span>
          ))}
        </div>
      </div>
      <i className="hv-mob__fly" style={css({ "--c": "#fb315c" })} />
      <i className="hv-mob__fly hv-mob__fly--b" style={css({ "--c": "#2f7cf6" })} />
      <span className="hv-mob__sync">
        <RefreshCw aria-hidden />
        Cross-Platform
      </span>
      <span className="hv-mob__tag hv-mob__tag--a">Android</span>
      <span className="hv-mob__tag hv-mob__tag--b">iOS</span>
    </div>
  );
}

/* ───────── WEB: code is typed in the editor and the page builds itself in the browser ───────── */
function WebScene() {
  const code = [
    ["t", 18, 0], ["a", 30, 1], ["t", 14, 1], ["s", 34, 2], ["a", 22, 2], ["t", 26, 1], ["s", 16, 0], ["a", 28, 1],
  ] as const;
  return (
    <div className="hv-box hv-web">
      <div className="hv-win hv-web__code">
        <div className="hv-web__tabs" aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
          <b />
        </div>
        <div className="hv-web__lines">
          {code.map(([tone, w, indent], k) => (
            <span key={k} className={`hv-web__ln hv-web__ln--${tone}`} style={css({ "--w": `${w * 2}%`, "--in": indent, "--k": k })} />
          ))}
          <span className="hv-web__caret" />
        </div>
      </div>
      <div className="hv-win hv-web__win">
        <WinBar />
        <div className="hv-web__page">
          <span className="hv-web__nav">
            <i />
            <b />
            <b />
            <b />
          </span>
          <span className="hv-web__hero">
            <b />
            <em />
            <i />
          </span>
          <span className="hv-web__cards">
            {[0, 1, 2].map((k) => (
              <i key={k} style={css({ "--k": k })} />
            ))}
          </span>
        </div>
      </div>
      <div className="hv-web__gauge" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle className="hv-web__track" cx="20" cy="20" r="16" pathLength={100} />
          <circle className="hv-web__fill" cx="20" cy="20" r="16" pathLength={100} />
        </svg>
        <Gauge />
      </div>
      <MousePointer2 className="hv-web__cursor" aria-hidden />
    </div>
  );
}

const scenes: Record<HeroVisualKind, () => React.ReactElement> = {
  web: WebScene,
  seo: SeoScene,
  social: SocialScene,
  ads: AdsScene,
  video: VideoScene,
  billing: BillingScene,
  erp: ErpScene,
  mobile: MobileScene,
};

/** Floating glass check-chips at the scene's edges. */
function Chips({ chips }: { chips: string[] }) {
  return (
    <ul className="hv-chips" aria-hidden="true">
      {chips.map((t, i) => (
        <li key={t} className={`hv-chip hv-chip--${i}`}>
          <span className="hv-tick">
            <Check />
          </span>
          <strong>{t}</strong>
        </li>
      ))}
    </ul>
  );
}

/**
 * A service's animated scene that tilts toward the cursor, with floating
 * check chips. Used in the service page heroes and the home page services
 * list. Styles in ServiceHeroVisual.css.
 */
export function HeroVisual({ kind, chips, label }: { kind: HeroVisualKind; chips: string[]; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${(-((e.clientY - b.top) / b.height - 0.5) * 12).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width - 0.5) * 16).toFixed(2)}deg`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  const Scene = scenes[kind];
  return (
    <div className="hv" ref={box} role="img" aria-label={label}>
      <div className="hv__glow" aria-hidden="true" />
      <div className="hv__tilt">
        <Scene />
      </div>
      <Chips chips={chips} />
    </div>
  );
}
