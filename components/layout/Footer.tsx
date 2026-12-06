import Image from "next/image";
import Link from "next/link";
import { Mail, PhoneCall } from "lucide-react";
import { FacebookGlyph, InstagramGlyph, LinkedinGlyph } from "@/components/layout/BrandGlyphs";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
  { label: "Blogs", href: "/blogs" },
];

export function Footer() {
  return (
    <footer className="bg-[#07122f] text-white">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Image src="/images/white_logo.png" alt="StratEdge" width={180} height={48} className="h-auto w-[180px]" loading="lazy" />
            <p
              className="mt-4 max-w-[340px] text-[16px] leading-8 text-white/65"
              style={{ fontFamily: "var(--secondary-font), sans-serif" }}
            >
              A trusted digital marketing company and web development company in
              Coimbatore, delivering high-performance websites that drive business
              growth.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                className="flex h-10 w-10 items-center justify-center rounded-full [background:var(--primary-gradient)] text-white transition hover:opacity-90"
                href="https://www.facebook.com/"
                aria-label="Facebook"
              >
                <FacebookGlyph className="text-lg" />
              </Link>
       
              <Link
                className="flex h-10 w-10 items-center justify-center rounded-full [background:var(--primary-gradient)] text-white transition hover:opacity-90"
                href="https://www.linkedin.com/"
                aria-label="LinkedIn"
              >
                <LinkedinGlyph className="text-lg" />
              </Link>
              <Link
                className="flex h-10 w-10 items-center justify-center rounded-full [background:var(--primary-gradient)] text-white transition hover:opacity-90"
                href="https://www.instagram.com/strat_edge_solutions"
                aria-label="Instagram"
              >
                <InstagramGlyph className="text-lg" />
              </Link>

            </div>
          </div>

          <div>
            <h2 className="text-[30px] font-bold">Quick Links</h2>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link className="text-[16px] text-white/70 transition hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[30px] font-bold">Contact</h2>
            <div className="mt-4 space-y-4 text-[16px] text-white/80">
              {[
                { city: "Coimbatore", tel: "+917845698242", label: "+91 78456 98242" },
                { city: "Bangalore", tel: "+919600467117", label: "+91 96004 67117" },
                { city: "UAE", tel: "+971569295910", label: "+971 56 929 5910" },
              ].map((p) => (
                <p key={p.tel} className="flex items-start gap-3">
                  <PhoneCall className="mt-1 size-4 shrink-0 text-[var(--primary)]" aria-hidden />
                  <span className="flex flex-col leading-snug">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{p.city}</span>
                    <Link href={`tel:${p.tel}`} className="transition hover:text-white">
                      {p.label}
                    </Link>
                  </span>
                </p>
              ))}
              <p className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-[var(--primary)]" aria-hidden />
                <Link href="mailto:info@stratedgesolutions.in">info@stratedgesolutions.in</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-5 text-[15px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 StratEdge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
