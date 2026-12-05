"use client";

import { useEffect, useRef } from "react";
import {
  BarChart3,
  Boxes,
  ClipboardList,
  Factory,
  Heart,
  Landmark,
  LayoutDashboard,
  MessageCircle,
  MousePointer2,
  Play,
  RefreshCw,
  Search,
  Send,
  Share2,
  ShoppingCart,
  ThumbsUp,
  TrendingUp,
  UserCog,
  Wifi,
} from "lucide-react";
import type { SceneKind } from "@/types/servicePage.types";
import { brandSvg } from "@/app/services/_services/brandLogos.service";
import type { Brand } from "@/app/services/_types/brand.types";
import { DeckChips } from "@/app/services/_components/ServiceDeck";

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

/* ───────── ERP: dashboard hub with orbiting modules and flowing data lines ───────── */
function ErpScene() {
  const mods: [string, React.ComponentType<{ "aria-hidden"?: boolean }>, string][] = [
    ["Finance", Landmark, "#fb315c"],
    ["Inventory", Boxes, "#38d6ff"],
    ["Sales", TrendingUp, "#ffc857"],
    ["Purchase", ShoppingCart, "#c78cfa"],
    ["Production", Factory, "#ff7a3d"],
    ["HR", UserCog, "#2fbf71"],
    ["Projects", ClipboardList, "#9744a6"],
    ["Reports", BarChart3, "#2f7cf6"],
  ];
  return (
    <div className="hv-box hv-erp">
      <div className="hv-erp__ring">
        <svg viewBox="-100 -100 200 200" aria-hidden="true">
          {mods.map((_, i) => {
            const a = (i / mods.length) * Math.PI * 2 - Math.PI / 2;
            return <line key={i} x1="0" y1="0" x2={(Math.cos(a) * 78).toFixed(2)} y2={(Math.sin(a) * 78).toFixed(2)} className={i % 2 ? "is-in" : ""} />;
          })}
          <circle r="78" />
        </svg>
        {mods.map(([name, Icon, c], i) => (
          <span key={name} className="hv-erp__node" style={css({ "--i": i, "--n": mods.length, "--c": c })}>
            <span className="hv-erp__spin">
              <span className="hv-erp__pill">
                <span className="hv-erp__ic">
                  <Icon aria-hidden />
                </span>
                <span className="hv-erp__nm">{name}</span>
              </span>
            </span>
          </span>
        ))}
      </div>
      <div className="hv-erp__core">
        <LayoutDashboard aria-hidden />
        <i />
        <i />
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

const scenes: Record<SceneKind, () => React.ReactElement> = {
  seo: SeoScene,
  social: SocialScene,
  ads: AdsScene,
  video: VideoScene,
  billing: BillingScene,
  erp: ErpScene,
  mobile: MobileScene,
};

/** Hero visual: a service-specific animated scene that tilts toward the cursor, with floating check chips. */
export function HeroVisual({ kind, chips, label }: { kind: SceneKind; chips: string[]; label: string }) {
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
      <DeckChips chips={chips} />
    </div>
  );
}
