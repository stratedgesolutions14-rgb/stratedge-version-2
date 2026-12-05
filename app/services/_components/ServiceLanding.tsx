import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { ServicePageContent } from "@/types/servicePage.types";
import { SvMotion } from "@/app/services/_components/SvMotion";
import { brandOf, brandSvg } from "@/app/services/_services/brandLogos.service";
import { PhoneDemo } from "@/app/services/_components/PhoneDemo";
import { ErpDemo } from "@/app/services/_components/ErpDemo";
import { FaqChat } from "@/app/services/_components/FaqChat";
import { HeroVisual } from "@/app/services/_components/HeroVisuals";
import { Coverflow, CubeRoll, FlipDuo, FlipGrid, PanelWall, PlatformOrbit, ProcessPrism, WhyStack } from "@/app/services/_components/Sections";
import "@/app/services/_styles/service-landing.css";
import "@/app/services/_styles/phone-demo.css";
import "@/app/services/_styles/service-deck.css";
import "@/app/services/_styles/hero-visuals.css";
import "@/app/services/_styles/panels.css";
import "@/app/services/_styles/erp-demo.css";
import "@/app/services/_styles/industry-apps.css";
import "@/app/services/_styles/faq-chat.css";

const CONTACT = "/contact";

/** Crisp HTML chips floating over each 3D hero model (words taken from the document). */
const heroChips: Record<ServicePageContent["kind"], string[]> = {
  seo: ["Technical SEO", "On-Page SEO", "Off-Page SEO", "Local SEO"],
  social: ["LinkedIn", "Facebook", "Instagram", "X", "YouTube"],
  ads: ["Google Ads", "Meta Ads", "Lead Generation", "Retargeting"],
  mobile: ["Android", "iOS", "Cross-Platform", "UI/UX Design"],
  video: ["Reels", "Promotional", "Corporate", "Motion Graphics"],
  billing: ["GST Billing", "Payments", "Invoices", "Reports"],
  erp: ["Finance", "Inventory", "Sales", "Purchase", "Production", "HR"],
};
/** Hero deck: 3 relatable mini screens per service; each label is a service name from the document. */
const heroDeck: Record<ServicePageContent["kind"], string[]> = {
  seo: [
    "Technical SEO",
    "On-Page SEO",
    "Off-Page SEO",
  ],
  social: [
    "Instagram Marketing",
    "Facebook Marketing",
    "LinkedIn Marketing",
  ],
  ads: [
    "Google Search Ads",
    "Meta Advertising Campaigns",
    "Lead Generation Campaigns",
  ],
  mobile: [
    "Android App Development",
    "iOS App Development",
    "Cross-Platform App Development",
  ],
  video: [
    "Social Media Video Editing",
    "Promotional Video Editing",
    "YouTube Video Editing",
  ],
  billing: [
    "GST Billing & Tax Calculation",
    "Payment & Outstanding Tracking",
    "Billing Reports & Analytics",
  ],
  erp: [
    "Finance & Accounting Management",
    "Inventory & Warehouse Management",
    "Reports & Business Analytics",
  ],
};
/** Mobile page: the live app demo shows each industry; features are phrases taken from that industry's text in the document. */
const mobileIndustries: Record<string, { short: string; features: string[] }> = {
  "Healthcare Businesses": { short: "Healthcare", features: ["Appointment requests", "Patient communication", "Healthcare information"] },
  "Retail & E-commerce Businesses": { short: "Retail & E-commerce", features: ["Explore products", "Place orders", "Purchasing services"] },
  "Education & Training Institutions": { short: "Education", features: ["Course information", "Learning resources", "Student communication"] },
  "Manufacturing Businesses": { short: "Manufacturing", features: ["Production updates", "Inventory information", "Employee workflows"] },
  "Logistics & Transportation Businesses": { short: "Logistics", features: ["Delivery updates", "Service requests", "Order information"] },
  "Startups & SMEs": { short: "Startups & SMEs", features: ["Target audience", "Services", "Growth requirements"] },
};

/** ERP page: the live dashboard switches between these industries; widgets are phrases from each industry's text in the document. */
const erpIndustries: Record<string, { short: string; features: string[] }> = {
  "Manufacturing Businesses": { short: "Manufacturing", features: ["Production planning", "Raw materials", "Purchase orders", "Finished goods"] },
  "Construction Businesses": { short: "Construction", features: ["Project information", "Material requirements", "Site activities", "Project progress"] },
  "Retail Businesses": { short: "Retail", features: ["Product inventory", "Sales billing", "Customer records", "Stock movement"] },
  "Healthcare Businesses": { short: "Healthcare", features: ["Administrative activities", "Billing", "Inventory", "Employee information"] },
  "Textile Businesses": { short: "Textile", features: ["Yarn and fabric inventory", "Dyeing and processing", "Quality", "Dispatch activities"] },
  "Logistics & Distribution Businesses": { short: "Logistics & Distribution", features: ["Order processing", "Procurement", "Dispatch", "Customer information"] },
};

const chipHues = ["#38d6ff", "#fb315c", "#c78cfa", "#ffc857", "#7ef0a6", "#ff7a3d"];
const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** Splits text into words that slide up one after another. */
function Words({ text, accentFrom = Infinity }: { text: string; accentFrom?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="sv-word">
            <span className={i >= accentFrom ? "sv-grad" : undefined} style={css({ "--i": i })}>
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
function Scrub({ text }: { text: string }) {
  return (
    <p className="sv-scrub" data-scrub>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="sv-sw">{w}</span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

function Head({ title, sub, light = false, center = true }: { title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <header className={`sv-head ${center ? "sv-head--center" : ""} ${light ? "sv-head--light" : ""}`} data-reveal>
      {sub ? <span className="sv-eyebrow">{sub}</span> : null}
      <h2 className="sv-h2 font-heading">{title}</h2>
    </header>
  );
}

/** Two rows of huge outlined words that drift and skew with scroll speed. */
function Kinetic({ words, tone = "dark" }: { words: string[]; tone?: "dark" | "light" }) {
  const line = [...words, ...words, ...words];
  return (
    <div className={`sv-kin sv-kin--${tone}`} aria-hidden="true">
      <div className="sv-kin__row" data-velo>
        {line.map((w, i) => (
          <span key={i} className={i % 2 ? "is-solid" : ""}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
      <div className="sv-kin__row sv-kin__row--rev" data-velo>
        {line.map((w, i) => (
          <span key={i} className={i % 2 ? "" : "is-solid"}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServiceLanding({ c, url }: { c: ServicePageContent; url: string }) {
  const titleWords = c.hero.title.split(" ").length;
  const services = c.services.items.map((s) => s.title);
  const tags = heroDeck[c.kind];
  const chips = c.why.items.slice(0, 3).map((w) => w.title);
  const trust = c.why.items.slice(3, 5).map((w) => w.title);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.hero.title,
      serviceType: services,
      provider: { "@type": "Organization", name: "StratEdge Solutions", url: "https://stratedgesolutions.in", logo: "https://stratedgesolutions.in/images/logo.png" },
      url,
      description: c.hero.lead[0],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stratedgesolutions.in/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://stratedgesolutions.in/services" },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <main className={`sv-page sv-page--${c.kind}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SvMotion />
      <div className="sv-progress" aria-hidden="true" />

      {/* ───────── HERO ───────── */}
      <section className="sv-hero">
        <div className="sv-hero__grid" aria-hidden="true" />
        <div className="sv-hero__glow sv-hero__glow--a" aria-hidden="true" />
        <div className="sv-hero__glow sv-hero__glow--b" aria-hidden="true" />
        <div className="sv-wrap sv-hero__inner">
          <div className="sv-hero__copy">
            <nav className="sv-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{c.name}</span>
            </nav>
            <h1 className="sv-hero__title font-heading">
              <Words text={c.hero.title} accentFrom={Math.max(1, titleWords - 2)} />
            </h1>
            {c.hero.lead.map((p, i) => (
              <p key={i} className="sv-hero__desc" style={css({ "--d": `${0.7 + i * 0.2}s` })}>
                {p}
              </p>
            ))}
            <ul className="sv-hero__tags" aria-label="Services">
              {tags.map((t, i) => (
                <li key={t} style={css({ "--i": i })}>
                  {t}
                </li>
              ))}
            </ul>
            <div className="sv-hero__ctas">
              <Link href={CONTACT} className="sv-btn sv-btn--primary" data-magnet>
                {c.hero.cta} <ArrowRight aria-hidden />
              </Link>
              <a href="#services" className="sv-btn sv-btn--ghost" data-magnet>
                Explore Services
              </a>
            </div>
            <ul className="sv-hero__trust">
              {trust.map((t) => (
                <li key={t}>
                  <span className="sv-tick">
                    <Check aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-hero__stage">
            <div className="sv-hero__halo" aria-hidden="true" />
            <HeroVisual kind={c.kind} chips={chips} label={c.hero.title} />
          </div>
        </div>
        <div className="sv-ticker" aria-hidden="true">
          <div className="sv-ticker__row">
            {[...services, ...services].map((s, i) => (
              <span key={i}>
                {s}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MOBILE: live app demo right below the hero ───────── */}
      {c.kind === "mobile" ? (
        <section className="sv-industries sv-industries--live" id="industries">
          <div className="sv-wrap">
            <Head title={c.industries.title} sub={c.industries.subtitle} />
            <PhoneDemo
              services={c.services.items}
              steps={c.process.steps}
              pricing={c.pricing?.items ?? []}
              faq={c.faq.items}
              benefits={c.benefits.items}
              cta={c.hero.cta}
              industries={c.industries.items
                .filter((it) => mobileIndustries[it.title])
                .map((it) => ({ title: it.title, body: it.body, ...mobileIndustries[it.title] }))}
            />
          </div>
        </section>
      ) : null}

      {/* ───────── ERP: live dashboard demo right below the hero ───────── */}
      {c.kind === "erp" ? (
        <section className="sv-industries sv-industries--live" id="industries">
          <div className="sv-wrap">
            <Head title={c.industries.title} sub={c.industries.subtitle} />
            <ErpDemo
              name={c.name}
              modules={c.services.items}
              benefits={c.benefits.items}
              flow={c.process.flow}
              faq={c.faq.items}
              industries={c.industries.items
                .filter((it) => erpIndustries[it.title])
                .map((it) => ({ title: it.title, body: it.body, ...erpIndustries[it.title] }))}
            />
          </div>
        </section>
      ) : null}

      {/* ───────── INTRO — words light up while scrolling ───────── */}
      <section className="sv-intro sv-intro--dark">
        <div className="sv-intro__orb" aria-hidden="true" />
        <div className="sv-wrap sv-intro__inner">
          <div className="sv-intro__side">
            <Head title={c.intro.title} center={false} light />
            <div className="sv-intro__stage">
              <div className="sv-hero__halo" aria-hidden="true" />
              <ul className="sv-chips" aria-hidden="true">
                {heroChips[c.kind].map((t, i) => {
                  const logo = brandOf(`${t} `);
                  return (
                    <li key={t} className={`sv-chip sv-chip--${i}`} style={css({ "--i": i, "--c": chipHues[i % chipHues.length] })}>
                      {logo ? <span className="sv-chip__logo" dangerouslySetInnerHTML={{ __html: brandSvg[logo] }} /> : <i />}
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="sv-intro__body">
            {c.intro.paragraphs.map((p, i) => (
              <Scrub key={i} text={p} />
            ))}
          </div>
        </div>
      </section>

      <Kinetic words={c.process.flow.slice(0, 4)} tone="light" />

      {/* ───────── SERVICES — flip cards ───────── */}
      <section className="sv-services" id="services">
        <div className="sv-services__beams" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="sv-wrap">
          <Head title={c.services.title} light />
          <FlipGrid items={c.services.items} kind={c.kind} />
        </div>
      </section>

      {/* ───────── BENEFITS — 3D ring carousel ───────── */}
      <section className="sv-benefits">
        <div className="sv-wrap">
          <Head title={c.benefits.title} />
        </div>
        <div className="sv-wrap">
          <PanelWall items={c.benefits.items} />
        </div>
      </section>

      {/* ───────── PLATFORMS ───────── */}
      {c.platforms ? (
        <section className="sv-platforms">
          <div className="sv-platforms__orbs" aria-hidden="true">
            <i />
            <i />
          </div>
          <div className="sv-wrap">
            <Head title={c.platforms.title} light />
            {c.platforms.groups.length > 1 ? <FlipDuo groups={c.platforms.groups} /> : <PlatformOrbit items={c.platforms.groups[0].items} />}
          </div>
        </section>
      ) : null}

      {/* ───────── PROCESS — pinned prism + rolling flow belt ───────── */}
      <section className="sv-process">
        <div className="sv-wrap">
          <Head title={c.process.title} />
        </div>
        <ProcessPrism steps={c.process.steps} />
        <div className="sv-flow" aria-label="Process flow">
          <div className="sv-flow__belt">
            {[0, 1].map((k) => (
              <ol key={k} className="sv-flow__row" aria-hidden={k === 1}>
                {c.process.flow.map((f, i) => (
                  <li key={f} style={css({ "--i": i })}>
                    {f}
                    <ArrowRight aria-hidden className="sv-flow__arrow" />
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </div>
      </section>

      <Kinetic words={c.industries.items.slice(0, 4).map((i) => i.title.split(" ")[0])} tone="light" />

      {/* ───────── INDUSTRIES — rolling cubes (mobile page shows the live app right after the hero instead) ───────── */}
      {c.kind !== "mobile" && c.kind !== "erp" ? (
        <section className="sv-industries" id="industries">
          <div className="sv-wrap">
            <Head title={c.industries.title} sub={c.industries.subtitle} />
            <CubeRoll items={c.industries.items} />
          </div>
        </section>
      ) : null}

      {/* ───────── PRICING — coverflow ───────── */}
      {c.pricing ? (
        <section className="sv-pricing">
          <div className="sv-wrap">
            <header className="sv-head sv-head--center sv-head--light" data-reveal>
              <h2 className="sv-h2 font-heading">{c.pricing.title}</h2>
              <p className="sv-intro-p">{c.pricing.intro}</p>
            </header>
          </div>
          <Coverflow items={c.pricing.items} />
        </section>
      ) : null}

      {/* ───────── WHY — stacking cards ───────── */}
      <section className="sv-why">
        <div className="sv-wrap">
          <Head title={c.why.title} light />
          <WhyStack items={c.why.items} />
        </div>
      </section>

      {/* ───────── FINAL CTA — zooms to full screen ───────── */}
      <section className="sv-final" data-zoom>
        <div className="sv-final__sticky">
          <div className="sv-final__card">
            <svg className="sv-final__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id={`sv-ring-${c.kind}`} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text>
                <textPath href={`#sv-ring-${c.kind}`}>{`${c.final.cta} ✦ ${c.final.cta} ✦ `}</textPath>
              </text>
            </svg>
            <div className="sv-final__copy">
              <h2 className="sv-h2 font-heading">{c.final.title}</h2>
              {c.final.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="sv-hero__ctas">
                <Link href={CONTACT} className="sv-btn sv-btn--primary" data-magnet>
                  {c.final.cta} <ArrowRight aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="sv-faq" id="faq">
        <div className="sv-faq__ghost" data-velo aria-hidden="true">
          FAQ · FAQ · FAQ · FAQ · FAQ · FAQ ·
        </div>
        <div className="sv-wrap">
          <Head title={c.faq.title} />
          <FaqChat items={c.faq.items} cta={c.hero.cta} name={c.name} />
        </div>
      </section>
    </main>
  );
}
