import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, PhoneCall } from "lucide-react";
import { FacebookGlyph, InstagramGlyph, LinkedinGlyph } from "@/components/layout/BrandGlyphs";
import { getContactEmail, getOffices } from "@/services/contactDetails.service";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
  { label: "Blogs", href: "/blogs" },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", Glyph: FacebookGlyph },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Glyph: LinkedinGlyph },
  { label: "Instagram", href: "https://www.instagram.com/strat_edge_solutions", Glyph: InstagramGlyph },
];

/**
 * Site footer on a white ground: a line of light runs along the top, and a
 * giant full-colour logo runs across the bottom, cut by the page edge
 * (styles in globals.css, "Site footer").
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <span className="site-footer__beam" aria-hidden="true" />
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div>
            <Image src="/images/logo.svg" alt="StratEdge" width={180} height={48} className="h-auto w-[180px]" loading="lazy" />
            <p className="site-footer__about">
              A trusted digital marketing company and web development company in
              Coimbatore, delivering high-performance websites that drive business
              growth.
            </p>
            <div className="site-footer__socials">
              {socials.map(({ label, href, Glyph }) => (
                <Link key={label} className="site-footer__social" href={href} aria-label={label}>
                  <Glyph className="text-lg" />
                </Link>
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className="site-footer__heading">
              Quick Links
            </h2>
            <ul className="site-footer__links">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link className="site-footer__link" href={item.href}>
                    <ArrowUpRight aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="site-footer__heading">Contact</h2>
            <div className="site-footer__contact">
              {getOffices().map((office) => (
                <p key={office.city}>
                  <span className="site-footer__icon">
                    <PhoneCall aria-hidden />
                  </span>
                  <span className="flex flex-col leading-snug">
                    <span className="site-footer__city">{office.city}</span>
                    {office.phones.map((phone) => (
                      <Link key={phone.tel} href={`tel:${phone.tel}`} className="site-footer__plain">
                        {phone.label}
                      </Link>
                    ))}
                  </span>
                </p>
              ))}
              <p>
                <span className="site-footer__icon">
                  <Mail aria-hidden />
                </span>
                <Link href={`mailto:${getContactEmail()}`} className="site-footer__plain">
                  {getContactEmail()}
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; 2026 StratEdge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="site-footer__plain">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="site-footer__plain">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
      <div className="site-footer__word" aria-hidden="true">
        <Image src="/images/logo-bold-v2.svg" alt="" width={2148} height={588} sizes="100vw" loading="lazy" />
      </div>
    </footer>
  );
}
