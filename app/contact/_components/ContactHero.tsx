"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { HangingPhone } from "@/app/contact/_components/HangingPhone";
import type { ContactHeroContent } from "@/app/contact/_types/contact.types";

type ContactHeroProps = {
  content: ContactHeroContent;
};

/**
 * The contact page opens on a telephone handset hanging into the hero on its
 * coiled cord (grab it and swing it). Under it, each office is a call link:
 * hovering or focusing one rings the handset and types out the number.
 */
export function ContactHero({ content }: ContactHeroProps) {
  return (
    <section className="ct-hero" aria-labelledby="ct-title">
      <span className="ct-hero__glow" aria-hidden="true" />

      <div className="ct-hero__inner">
        <div className="ct-hero__copy">
          <nav className="ct-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <h1 id="ct-title" className="ct-hero__title">
            {content.title}
          </h1>
          <p className="ct-hero__lead">{content.lead}</p>
          <div className="ct-hero__links">
            <a href="#ct-form" className="ct-hero__primary">
              Send a message
            </a>
            <a href={`mailto:${content.email}`} className="ct-hero__email">
              <Mail aria-hidden="true" />
              {content.email}
            </a>
          </div>
        </div>

        <div className="ct-hang">
          <HangingPhone />

          <div className="ct-call">
            <p className="ct-call__hint" aria-hidden="true">
              Pick an office to ring
            </p>
            <ul className="ct-offices" aria-label="Call an office">
              {content.offices.map((item) => (
                <li key={item.tel}>
                  <a href={`tel:${item.tel}`} className="ct-office">
                    <span className="ct-office__bars" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ct-office__city">{item.city}</span>
                    <span className="ct-office__number">
                      <small aria-hidden="true">Calling {item.city}</small>
                      <span className="ct-office__digits">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
