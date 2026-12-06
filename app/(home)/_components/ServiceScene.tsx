import Image from "next/image";
import {
  Bell,
  Calculator,
  ChevronRight,
  Heart,
  House,
  LayoutGrid,
  MessageCircle,
  MousePointer2,
  Package,
  Search,
  Send,
  ShoppingCart,
  Star,
  UserRound,
  Users,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { SearchListing, ServiceScene as ServiceSceneData } from "@/app/(home)/_types/home.types";

type ServiceSceneProps = {
  scene: ServiceSceneData;
  isActive: boolean;
};

type SceneProps = {
  scene: ServiceSceneData;
};

/*
 * One small animated demo per service, drawn in HTML so it stays sharp at any
 * size and costs no extra images. The demos are decorative (hidden from
 * assistive tech): the caption beside them says what the service is.
 * Styles and timing: `.sc-*` in _styles/services.css.
 */

/** A wireframe line, used only while the web demo is still "being built". */
function Bar({ className = "" }: { className?: string }) {
  return <span className={`sc-bar ${className}`} />;
}

const indexStyle = (i: number) => ({ "--i": i }) as CSSProperties;

/** The web demo's claims, in the words of the Web Development service description. */
const webFeatures = ["Modern design", "Seamless performance", "Every device"];

function WebScene({ scene }: SceneProps) {
  const shots = scene.images;
  const names = scene.siteNames ?? [];
  const last = shots.length - 1;
  return (
    <div className="sc-web">
      <div className="sc-browser">
        <div className="sc-browser__bar">
          <i />
          <i />
          <i />
          <span className="sc-browser__url">
            {names.map((name, n) => (
              <span key={name} data-last={n === last} style={{ "--n": n } as CSSProperties}>
                {name}
              </span>
            ))}
          </span>
        </div>
        <div className="sc-browser__page">
          {shots.map((src, n) => (
            <span key={src} className="sc-web__shot" style={{ "--n": n } as CSSProperties}>
              <Image src={src} alt="" fill sizes="36rem" />
            </span>
          ))}
        </div>
      </div>

      <div className="sc-web__features">
        {webFeatures.map((feature, i) => (
          <span key={feature} className="sc-web__feature" style={indexStyle(i)}>
            <span className="sc-web__tick">✓</span>
            {feature}
          </span>
        ))}
      </div>
    </div>
  );
}

const appTabs = [House, LayoutGrid, Bell, UserRound];

function AppScene({ scene }: SceneProps) {
  const [logo] = scene.images;
  const items = scene.appItems ?? [];
  return (
    <div className="sc-app">
      <div className="sc-phone sc-phone--back" />
      <div className="sc-phone">
        <span className="sc-phone__notch" />
        <span className="sc-phone__screen">
          <span className="sc-appui">
            <span className="sc-appui__top">
              <Image src={logo} alt="" width={120} height={40} />
              <span className="sc-appui__avatar" />
            </span>
            <span className="sc-appui__card">
              <span className="sc-appui__eyebrow">StratEdge Solutions</span>
              <span className="sc-appui__headline">Book a free demo</span>
              <span className="sc-appui__go">
                <ChevronRight />
              </span>
            </span>
            {items.map((item, i) => (
              <span key={item.title} className="sc-appui__row" style={indexStyle(i)}>
                <span className="sc-appui__icon">
                  <Image src={item.iconSrc} alt="" width={40} height={40} />
                </span>
                <span className="sc-appui__text">
                  <span className="sc-appui__title">{item.title}</span>
                  <span className="sc-appui__meta">View details</span>
                </span>
              </span>
            ))}
            <span className="sc-appui__tabs">
              {appTabs.map((Icon, i) => (
                <Icon key={i} data-on={i === 0} />
              ))}
            </span>
          </span>
        </span>
      </div>
      <div className="sc-toast sc-toast--one">
        <span className="sc-toast__icon">
          <Bell />
        </span>
        <span className="sc-toast__text">
          <span className="sc-toast__title">New enquiry</span>
          <span className="sc-toast__meta">{items[0]?.title} · just now</span>
        </span>
      </div>
      <div className="sc-toast sc-toast--two">
        <span className="sc-stars">
          <Star />
          <Star />
          <Star />
          <Star />
          <Star />
        </span>
      </div>
    </div>
  );
}

function BillingScene({ scene }: SceneProps) {
  const invoice = scene.invoice;
  if (!invoice) return null;
  return (
    <div className="sc-billing">
      <div className="sc-invoice">
        <div className="sc-invoice__head">
          <span className="sc-invoice__title">Tax invoice</span>
          <span className="sc-invoice__gst">GST</span>
        </div>
        <div className="sc-invoice__row sc-invoice__row--labels">
          <span>Item</span>
          <span>Qty</span>
          <span>Amount</span>
        </div>
        {invoice.lines.map((line, i) => (
          <div key={line.item} className="sc-invoice__row" style={indexStyle(i)}>
            <span>{line.item}</span>
            <span>{line.qty}</span>
            <span>{line.amount}</span>
          </div>
        ))}
        <div className="sc-invoice__sums">
          <span>Subtotal</span>
          <span>{invoice.subtotal}</span>
          <span>{invoice.tax.label}</span>
          <span>{invoice.tax.amount}</span>
        </div>
        <div className="sc-invoice__total">
          <span>Total</span>
          <span>{invoice.total}</span>
        </div>
        <span className="sc-invoice__stamp">Paid</span>
      </div>
      <div className="sc-calc">
        <Calculator />
      </div>
    </div>
  );
}

const erpModules = [
  { label: "Sales", Icon: ShoppingCart },
  { label: "Stock", Icon: Package },
  { label: "Accounts", Icon: Calculator },
  { label: "People", Icon: Users },
];

function ErpScene({ scene }: SceneProps) {
  const [logo] = scene.images;
  return (
    <div className="sc-erp">
      {erpModules.map(({ label }, i) => (
        <span key={label} className="sc-erp__link" data-corner={i}>
          <span className="sc-erp__pulse" />
        </span>
      ))}
      <span className="sc-erp__hub">
        <span className="sc-erp__ring" />
        <Image src={logo} alt="" width={120} height={40} />
      </span>
      {erpModules.map(({ label, Icon }, i) => (
        <span key={label} className="sc-erp__module" data-corner={i}>
          <Icon />
          {label}
        </span>
      ))}
    </div>
  );
}

/** StratEdge's search result, with its real page title and description. */
function Listing({ listing, logo }: { listing: SearchListing; logo: string }) {
  return (
    <>
      <span className="sc-listing__site">
        <span className="sc-listing__favicon">
          <Image src={logo} alt="" width={40} height={40} />
        </span>
        <span>
          <span className="sc-listing__name">{listing.site}</span>
          <span className="sc-listing__crumb">{listing.crumb}</span>
        </span>
      </span>
      <span className="sc-listing__title">{listing.title}</span>
      <span className="sc-listing__text">{listing.description}</span>
    </>
  );
}

function SeoScene({ scene }: SceneProps) {
  const [logo] = scene.images;
  if (!scene.listing) return null;
  return (
    <div className="sc-seo">
      <div className="sc-serp">
        <div className="sc-serp__search">
          <Search />
          <span>seo services stratedge</span>
        </div>
        <div className="sc-serp__results">
          {[0, 1].map((row) => (
            <div key={row} className="sc-serp__row" style={{ "--pos": row } as CSSProperties}>
              <Bar className="sc-bar--short" />
              <Bar className="sc-bar--link" />
              <Bar />
            </div>
          ))}
          <div className="sc-serp__row sc-serp__row--ours">
            <Listing listing={scene.listing} logo={logo} />
            <span className="sc-serp__rank">#1</span>
          </div>
        </div>
      </div>
      <div className="sc-traffic">
        <span className="sc-traffic__label">Organic traffic</span>
        <span className="sc-traffic__bars">
          {[30, 42, 38, 58, 70, 92].map((height, i) => (
            <span key={i} style={{ "--h": `${height}%`, "--i": i } as CSSProperties} />
          ))}
        </span>
      </div>
    </div>
  );
}

function SocialScene({ scene }: SceneProps) {
  const [logo, ...posts] = scene.images;
  return (
    <div className="sc-social">
      {posts.slice(1).map((src, i) => (
        <span key={src} className="sc-social__behind" data-side={i}>
          <Image src={src} alt="" fill sizes="12rem" />
        </span>
      ))}
      <div className="sc-post">
        <div className="sc-post__head">
          <span className="sc-post__avatar">
            <Image src={logo} alt="" width={60} height={20} />
          </span>
          strat_edge_solutions
        </div>
        <span className="sc-post__image">
          <Image src={posts[0]} alt="" fill sizes="16rem" />
          <span className="sc-post__burst">
            <Heart />
          </span>
        </span>
        <div className="sc-post__actions">
          <Heart className="sc-post__like" />
          <MessageCircle />
          <Send />
        </div>
      </div>
      <span className="sc-hearts">
        {[0, 1, 2, 3, 4].map((i) => (
          <Heart key={i} style={indexStyle(i)} />
        ))}
      </span>
    </div>
  );
}

function AdsScene({ scene }: SceneProps) {
  const [logo] = scene.images;
  if (!scene.listing) return null;
  const [first, ...rest] = scene.extensions ?? [];
  return (
    <div className="sc-ads">
      <div className="sc-ad">
        <span className="sc-ad__sponsored">Sponsored</span>
        <Listing listing={scene.listing} logo={logo} />
        <span className="sc-ad__extensions">
          <span className="sc-ad__cta">
            {first}
            <span className="sc-ad__ripple" />
            <MousePointer2 className="sc-ad__cursor" />
          </span>
          {rest.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </span>
      </div>
      <div className="sc-chart">
        <span className="sc-chart__label">Enquiries</span>
        <span className="sc-chart__bars">
          {[24, 36, 30, 52, 66, 84, 100].map((height, i) => (
            <span key={i} style={{ "--h": `${height}%`, "--i": i } as CSSProperties} />
          ))}
        </span>
      </div>
    </div>
  );
}

const gradeSliders = [
  { label: "Exposure", from: "30%", to: "62%" },
  { label: "Contrast", from: "45%", to: "70%" },
  { label: "Saturation", from: "20%", to: "82%" },
];

const captionWords = ["Build.", "Brand.", "Grow."];

function VideoScene({ scene }: SceneProps) {
  const [reel, ...clips] = scene.images;
  return (
    <div className="sc-video">
      <div className="sc-editor">
        <div className="sc-editor__bar">
          <span className="sc-editor__lights">
            <i />
            <i />
            <i />
          </span>
          <span className="sc-editor__file">brand-reel.mp4</span>
          <span className="sc-editor__export">Export</span>
        </div>

        <div className="sc-editor__main">
          <div className="sc-editor__media">
            <span className="sc-editor__label">Media</span>
            {clips.map((src, i) => (
              <span key={src} className="sc-editor__thumb" style={indexStyle(i)}>
                <Image src={src} alt="" fill sizes="6rem" />
              </span>
            ))}
          </div>

          <div className="sc-editor__preview">
            <span className="sc-editor__tag">Raw</span>
            <span className="sc-reel">
              <Image className="sc-reel__raw" src={reel} alt="" fill sizes="10rem" />
              {/* The graded picture is uncovered left to right: the wrapper slides in, its image slides back. */}
              <span className="sc-reel__graded">
                <span className="sc-reel__graded-inner">
                  <Image src={reel} alt="" fill sizes="10rem" />
                </span>
              </span>
              <span className="sc-reel__caption">
                {captionWords.map((word, i) => (
                  <span key={word} style={indexStyle(i)}>
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span className="sc-editor__tag sc-editor__tag--edited">Edited</span>
            <span className="sc-editor__done">
              <span className="sc-editor__check">✓</span>
              Ready to post
            </span>
          </div>

          <div className="sc-editor__grade">
            <span className="sc-editor__label">Colour</span>
            {gradeSliders.map((slider) => (
              <span key={slider.label} className="sc-slider">
                <span className="sc-slider__label">{slider.label}</span>
                <span className="sc-slider__track">
                  <span
                    className="sc-slider__knob"
                    style={{ "--from": slider.from, "--to": slider.to } as CSSProperties}
                  >
                    <span />
                  </span>
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="sc-timeline">
          <span className="sc-timeline__name">V1</span>
          <div className="sc-timeline__track">
            {clips.map((src, i) => (
              <span key={src} className="sc-timeline__clip" style={indexStyle(i)}>
                <Image src={src} alt="" fill sizes="8rem" />
              </span>
            ))}
          </div>
          <span className="sc-timeline__name">T1</span>
          <div className="sc-timeline__track">
            <span className="sc-timeline__text">{captionWords.join(" ")}</span>
          </div>
          <span className="sc-timeline__name">A1</span>
          <div className="sc-timeline__track sc-timeline__track--audio">
            {Array.from({ length: 48 }, (_, i) => (
              <span key={i} style={{ "--h": `${30 + ((i * 37) % 60)}%` } as CSSProperties} />
            ))}
          </div>
          <span className="sc-timeline__head">
            <span />
          </span>
        </div>
      </div>
    </div>
  );
}

const scenes = {
  web: WebScene,
  app: AppScene,
  billing: BillingScene,
  erp: ErpScene,
  seo: SeoScene,
  social: SocialScene,
  ads: AdsScene,
  video: VideoScene,
};

export function ServiceScene({ scene, isActive }: ServiceSceneProps) {
  const Scene = scenes[scene.kind];
  return (
    <div className="sc" data-scene={scene.kind} data-active={isActive} aria-hidden="true">
      <Scene scene={scene} />
    </div>
  );
}
