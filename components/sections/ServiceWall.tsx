import { Heart, MessageCircle, MousePointer2, Play, Search, Send, TrendingUp } from "lucide-react";
import type { HeroVisualKind } from "@/types/servicePage.types";
import { PauseOffscreen } from "@/components/ui/PauseOffscreen";
import "@/components/sections/ServiceWall.css";

type Kind = HeroVisualKind;

const palettes = [
  ["#fb315c", "#9744a6"],
  ["#38d6ff", "#5b2a8f"],
  ["#ffc857", "#fb315c"],
  ["#7ef0a6", "#1d6b8f"],
  ["#c78cfa", "#fb315c"],
  ["#ff7a3d", "#9744a6"],
];
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

const Bar = () => (
  <span className="svw-bar">
    <i />
    <i />
    <i />
    <em />
  </span>
);

/* Website: a landing page with a hero, a call to action and content blocks. */
const Web = () => (
  <>
    <Bar />
    <span className="svw-web__hero">
      <b />
      <em />
      <u />
    </span>
    <span className="svw-web__row">
      <i />
      <i />
      <i />
    </span>
  </>
);

/* SEO: a results page where your listing sits at #1 and traffic climbs. */
const Seo = () => (
  <>
    <Bar />
    <span className="svw-seo__q">
      <Search aria-hidden />
      <em />
    </span>
    {[0, 1, 2].map((r) => (
      <span key={r} className={`svw-seo__row ${r === 0 ? "is-top" : ""}`}>
        <s />
        <b />
        <em />
        {r === 0 ? <TrendingUp aria-hidden /> : null}
      </span>
    ))}
  </>
);

/* Social: a post with a pulsing like and growing engagement. */
const Social = () => (
  <>
    <span className="svw-soc__head">
      <i />
      <b />
      <em />
    </span>
    <span className="svw-soc__img" />
    <span className="svw-soc__acts">
      <Heart aria-hidden className="is-like" />
      <MessageCircle aria-hidden />
      <Send aria-hidden />
      <em />
    </span>
  </>
);

/* Ads: a sponsored card, a clicked call-to-action and rising clicks. */
const Ads = () => (
  <>
    <span className="svw-ad__top">
      <b>Ad</b>
      <em />
    </span>
    <span className="svw-ad__copy">
      <b />
      <em />
      <u>
        <MousePointer2 aria-hidden />
      </u>
    </span>
    <span className="svw-ad__chart">
      {[30, 45, 38, 60, 72, 90].map((h, k) => (
        <b key={k} style={css({ "--h": `${h}%`, "--k": k })} />
      ))}
    </span>
  </>
);

/* Mobile: a phone screen with app cards and a tab bar. */
const Mobile = () => (
  <>
    <span className="svw-mob__notch" />
    <span className="svw-mob__hero" />
    <span className="svw-mob__cards">
      <i />
      <i />
      <i />
      <i />
    </span>
    <span className="svw-mob__tabs">
      <i />
      <i />
      <i />
      <i />
    </span>
  </>
);

/* Video: a player above an editing timeline with a moving playhead. */
const Video = () => (
  <>
    <span className="svw-vid__screen">
      <Play aria-hidden />
    </span>
    <span className="svw-vid__tl">
      <span className="svw-vid__track">
        <i style={css({ "--w": "34%" })} />
        <i style={css({ "--w": "22%" })} />
        <i style={css({ "--w": "30%" })} />
      </span>
      <span className="svw-vid__track is-b">
        <i style={css({ "--w": "52%" })} />
        <i style={css({ "--w": "36%" })} />
      </span>
      <span className="svw-vid__head" />
    </span>
  </>
);

/* Billing: an invoice with line items, a total and a paid stamp. */
const Billing = () => (
  <>
    <span className="svw-inv__top">
      <b />
      <em />
    </span>
    {[0, 1, 2].map((r) => (
      <span key={r} className="svw-inv__line">
        <em />
        <b />
      </span>
    ))}
    <span className="svw-inv__total">
      <em />
      <b />
    </span>
    <span className="svw-inv__stamp">GST</span>
  </>
);

/* ERP: a module dashboard with KPIs, a ring chart and a data table. */
const Erp = () => (
  <span className="svw-erp">
    <span className="svw-erp__side">
      <b />
      <em />
      <em />
      <em />
      <em />
    </span>
    <span className="svw-erp__main">
      <span className="svw-erp__kpis">
        <i />
        <i />
        <i />
      </span>
      <span className="svw-erp__row">
        <span className="svw-erp__ring" />
        <span className="svw-erp__table">
          <em />
          <em />
          <em />
          <em />
        </span>
      </span>
    </span>
  </span>
);

const tiles: Record<Kind, () => React.ReactElement> = { web: Web, seo: Seo, social: Social, ads: Ads, mobile: Mobile, video: Video, billing: Billing, erp: Erp };

function ServiceTile({ kind, tone }: { kind: Kind; tone: number }) {
  const [a, b] = palettes[tone % palettes.length];
  const Body = tiles[kind];
  return (
    <div className={`svw-tile svw-tile--${kind}`} style={css({ "--a": a, "--b": b })}>
      <Body />
    </div>
  );
}

/**
 * Tilted wall of three endlessly scrolling columns of tiles (pure CSS animation).
 * One kind fills the wall with that service; several kinds are mixed, each column starting at a different one.
 */
export function ServiceWall({ kinds }: { kinds: Kind[] }) {
  const tall = kinds.length === 1 && kinds[0] === "mobile";
  return (
    <PauseOffscreen className={`svw-wall ${tall ? "svw-wall--tall" : ""}`}>
      <div className="svw-wall__plane">
        {[0, 1, 2].map((col) => {
          const tiles = [0, 1, 2, 3, 4, 5].map((i) => ({ kind: kinds[(i + col * 3) % kinds.length], tone: (i + col * 3) % 6 }));
          return (
            <div key={col} className={`svw-wall__col ${col === 1 ? "is-rev" : ""}`} style={css({ "--dur": `${26 + col * 6}s` })}>
              <div className="svw-wall__track">
                {[...tiles, ...tiles].map((t, i) => (
                  <ServiceTile key={i} kind={t.kind} tone={t.tone} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PauseOffscreen>
  );
}
