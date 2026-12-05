import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { wdHero } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { Words } from "@/app/services/web-development-company/_components/Words";
import { HeroTags } from "@/app/services/web-development-company/_components/HeroTags";
import { HeroDeck } from "@/app/services/web-development-company/_components/HeroDeck";

const CONTACT = "/contact";

export function WdHeroSection() {
  return (
    <section className="wd-hero">
      <div className="wd-hero__grid" aria-hidden="true" />
      <div className="wd-hero__glow wd-hero__glow--a" aria-hidden="true" />
      <div className="wd-hero__glow wd-hero__glow--b" aria-hidden="true" />
      <div className="wd-wrap wd-hero__inner">
        <div className="wd-hero__copy">
          <nav className="wd-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Website Development</span>
          </nav>
          <span className="wd-eyebrow wd-eyebrow--light wd-hero__eyebrow">{wdHero.eyebrow}</span>
          <h1 className="wd-hero__title font-heading">
            <Words text={wdHero.h1} accentFrom={7} />
          </h1>
          <p className="wd-hero__desc">{wdHero.description}</p>
          <HeroTags tags={wdHero.tags} />
          <div className="wd-hero__ctas">
            <Link href={CONTACT} className="wd-btn wd-btn--primary" data-magnet>
              {wdHero.primaryCta} <ArrowRight aria-hidden />
            </Link>
            <a href="#services" className="wd-btn wd-btn--ghost" data-magnet>
              {wdHero.secondaryCta}
            </a>
          </div>
          <ul className="wd-hero__trust">
            {wdHero.trust.map((t) => (
              <li key={t.strong}>
                <span className="wd-tick">
                  <Check aria-hidden />
                </span>
                <span>
                  <strong>{t.strong}</strong> — {t.rest}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="wd-hero__stage">
          <HeroDeck tags={wdHero.tags} trust={wdHero.trust} label={wdHero.illustrationAlt} />
        </div>
      </div>
      <div className="wd-scrollcue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
