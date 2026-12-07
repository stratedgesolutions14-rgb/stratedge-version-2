import type { CSSProperties } from "react";
import {
  BadgeCheck,
  Heart,
  MessageCircle,
  MousePointerClick,
  Play,
  Search,
  Send,
  Smartphone,
} from "lucide-react";
import type { HomeServiceIcon } from "@/app/(home)/_types/home.types";

/** `--d` for a staggered entrance. */
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** Bar heights (%) for the dashboard and ad charts. */
const BARS = [38, 56, 44, 72, 64, 90];

/**
 * A small working picture of one service, drawn as UI: a web page, search
 * results, a phone, an invoice, a dashboard, a social post, an ad and a video
 * timeline. Its parts play in when the tile turns to it (CSS, on the face's
 * data-state). Decorative: the list beside it carries the words.
 */
export function ServiceScene({ kind }: { kind: HomeServiceIcon }) {
  switch (kind) {
    case "web":
      return (
        <div className="ss ss--web">
          <div className="ss__bar">
            <i />
            <i />
            <i />
            <span />
          </div>
          <div className="ss__webhero">
            <div>
              <span className="ln ln--xl ss__in" style={d(0)} />
              <span className="ln ln--l ss__in" style={d(1)} />
              <span className="ln ln--m ln--dim ss__in" style={d(2)} />
              <span className="ss__pill ss__in" style={d(3)} />
            </div>
            <span className="ss__art ss__in" style={d(2)}>
              <i />
              <i />
            </span>
          </div>
          <div className="ss__cards">
            {[4, 5, 6].map((n) => (
              <span key={n} className="ss__in" style={d(n)} />
            ))}
          </div>
        </div>
      );
    case "seo":
      return (
        <div className="ss ss--seo">
          <div className="ss__search ss__in" style={d(0)}>
            <Search />
            <span className="ln ln--m" />
          </div>
          <div className="ss__result ss__result--top ss__in" style={d(1)}>
            <span className="ln ln--s ln--accent" />
            <span className="ln ln--l" />
            <b>#1</b>
          </div>
          {[2, 3].map((n) => (
            <div key={n} className="ss__result ss__in" style={d(n)}>
              <span className="ln ln--s ln--dim" />
              <span className="ln ln--m ln--dim" />
            </div>
          ))}
          <svg className="ss__chart" viewBox="0 0 100 40" preserveAspectRatio="none">
            <polyline points="0,36 18,30 34,32 50,20 66,17 82,8 100,2" pathLength={1} />
          </svg>
        </div>
      );
    case "app":
      return (
        <div className="ss ss--app">
          <div className="ss__phone">
            <span className="ss__island" />
            <span className="ss__apphero ss__in" style={d(0)} />
            {[1, 2, 3].map((n) => (
              <span key={n} className="ss__row ss__in" style={d(n)}>
                <i />
                <span className="ln ln--l" />
              </span>
            ))}
            <span className="ss__tabs">
              <i />
              <i />
              <i />
            </span>
          </div>
          <span className="ss__notify ss__in" style={d(5)}>
            <Smartphone />
            <span className="ln ln--m" />
          </span>
        </div>
      );
    case "billing":
      return (
        <div className="ss ss--bill">
          <div className="ss__paper">
            <div className="ss__billhead ss__in" style={d(0)}>
              <span className="ss__logo" />
              <span className="ln ln--s ln--dim" />
            </div>
            {[1, 2, 3].map((n) => (
              <div key={n} className="ss__line ss__in" style={d(n)}>
                <span className="ln ln--m ln--dim" />
                <span className="ln ln--xs" />
              </div>
            ))}
            <div className="ss__total ss__in" style={d(4)}>
              <span className="ln ln--s" />
              <span className="ln ln--xs ln--accent" />
            </div>
          </div>
          <span className="ss__stamp">
            <BadgeCheck />
          </span>
        </div>
      );
    case "erp":
      return (
        <div className="ss ss--erp">
          <aside className="ss__side">
            <span className="ss__logo" />
            {[0, 1, 2, 3].map((n) => (
              <i key={n} data-on={n === 1 || undefined} />
            ))}
          </aside>
          <div className="ss__main">
            <div className="ss__kpis">
              {[0, 1, 2].map((n) => (
                <span key={n} className="ss__in" style={d(n)}>
                  <span className="ln ln--s ln--dim" />
                  <b />
                </span>
              ))}
            </div>
            <div className="ss__bars">
              {BARS.map((h, i) => (
                <i key={i} style={{ "--h": `${h}%`, "--d": i } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      );
    case "social":
      return (
        <div className="ss ss--social">
          <div className="ss__post">
            <div className="ss__who ss__in" style={d(0)}>
              <span className="ss__avatar" />
              <span className="ln ln--m" />
            </div>
            <span className="ss__photo ss__in" style={d(1)}>
              <i />
            </span>
            <div className="ss__acts ss__in" style={d(2)}>
              <Heart className="ss__heart" />
              <MessageCircle />
              <Send />
            </div>
          </div>
          <span className="ss__burst">
            <Heart />
          </span>
          <span className="ss__bubble ss__bubble--1">
            <Heart />
          </span>
          <span className="ss__bubble ss__bubble--2">
            <MessageCircle />
          </span>
        </div>
      );
    case "ads":
      return (
        <div className="ss ss--ads">
          <div className="ss__ad ss__in" style={d(0)}>
            <span className="ss__sponsor">
              <i />
              <span className="ln ln--s ln--dim" />
            </span>
            <span className="ss__adimg" />
            <span className="ss__adcta">
              <span className="ln ln--m" />
              <MousePointerClick />
            </span>
          </div>
          <div className="ss__adbars">
            {BARS.map((h, i) => (
              <i key={i} style={{ "--h": `${h}%`, "--d": i } as CSSProperties} />
            ))}
          </div>
        </div>
      );
    case "video":
      return (
        <div className="ss ss--video">
          <div className="ss__preview ss__in" style={d(0)}>
            <span className="ss__play">
              <Play />
            </span>
          </div>
          <div className="ss__timeline">
            <span className="ss__head" />
            <div className="ss__track">
              <i className="ss__in" style={{ "--d": 1, "--w": "38%" } as CSSProperties} />
              <i className="ss__in" style={{ "--d": 2, "--w": "26%" } as CSSProperties} />
              <i className="ss__in" style={{ "--d": 3, "--w": "30%" } as CSSProperties} />
            </div>
            <div className="ss__track ss__track--audio">
              <i className="ss__in" style={{ "--d": 4, "--w": "62%" } as CSSProperties} />
              <i className="ss__in" style={{ "--d": 5, "--w": "30%" } as CSSProperties} />
            </div>
          </div>
        </div>
      );
  }
}
