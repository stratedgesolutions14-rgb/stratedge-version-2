"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/Sheet";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Our Team", href: "/our-team" },
  { label: "Blogs", href: "/blogs" },
];

const contact: NavItem = { label: "Contact us", href: "/contact" };

/** The logo's red-to-purple, darkened so white text on it passes AA. */
const brandGradient = "bg-[linear-gradient(100deg,#d1001c,#9c1d6e_55%,#7a3384)]";

/** A gradient underline that grows from the left on hover and stays under the current page. */
const linkClassName = [
  "relative inline-flex items-center py-2 text-[0.95rem] font-bold tracking-tight transition-colors",
  "after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:rounded-full after:content-['']",
  "after:bg-[linear-gradient(90deg,#fb071e,#8b3f95)] after:origin-left after:transition-transform after:duration-300",
  "after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:transition-none",
].join(" ");

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

/*
 * The header. Every page gets a thin brand-coloured line along its bottom edge
 * that fills as the page scrolls. On the home page, whose hero is dark, the
 * header floats over the hero with no background, then turns into a slimmer
 * frosted bar once the page scrolls.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const contactActive = isActive(pathname, contact.href);
  const progressRef = useRef<HTMLSpanElement>(null);
  const scrolled = useScrollProgress(progressRef);
  const onDark = pathname === "/";

  const headerClassName = onDark
    ? `fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-white/10 bg-[#12081b]/70 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`
    : "sticky top-0 z-50 w-full border-b border-zinc-900/[0.06] bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75";

  return (
    <header className={headerClassName}>
      <nav
        aria-label="Main"
        className={`mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-4 transition-[height] duration-500 motion-reduce:transition-none xl:max-w-[1180px] 2xl:max-w-[1120px] ${
          onDark && scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" className="shrink-0">
          <Image
            src={onDark ? "/images/white_logo.png" : "/images/logo.png"}
            alt="StratEdge Solutions home"
            width={170}
            height={47}
            preload
            className={`h-auto transition-[width] duration-500 motion-reduce:transition-none ${
              onDark && scrolled ? "w-[150px]" : "w-[170px]"
            }`}
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`${linkClassName} ${
                      active
                        ? `${onDark ? "text-white" : "text-[#c2001b]"} after:scale-x-100`
                        : `${
                            onDark ? "text-white/80 hover:text-white" : "text-zinc-700 hover:text-zinc-950"
                          } after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100`
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href={contact.href}
            aria-current={contactActive ? "page" : undefined}
            className={`${brandGradient} inline-flex h-11 items-center rounded-full px-6 text-[0.95rem] font-bold text-white shadow-[0_8px_22px_-8px_rgb(194_0_27/0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7a3384] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
          >
            {contact.label}
          </Link>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={`shrink-0 md:hidden ${onDark ? "text-white hover:bg-white/10 hover:text-white" : ""}`}
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full max-w-sm flex-col gap-0 p-0 sm:max-w-sm">
            <span aria-hidden="true" className="h-1 w-full bg-[linear-gradient(90deg,#fb071e,#8b3f95)]" />
            <SheetHeader className="border-b border-zinc-100 p-4 text-left">
              <SheetTitle className="text-lg">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-1 flex-col py-2" aria-label="Main">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`relative border-b border-zinc-100 px-5 py-4 text-lg font-bold transition-colors before:absolute before:inset-y-3 before:left-0 before:w-1 before:rounded-r-full before:bg-[linear-gradient(180deg,#fb071e,#8b3f95)] before:content-[''] ${
                      active
                        ? "bg-rose-50/60 text-[#c2001b] before:opacity-100"
                        : "text-zinc-800 before:opacity-0 hover:bg-zinc-50 hover:text-zinc-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-zinc-100 p-4">
              <Link
                href={contact.href}
                onClick={() => setMobileOpen(false)}
                aria-current={contactActive ? "page" : undefined}
                className={`${brandGradient} flex h-12 w-full items-center justify-center rounded-full text-base font-bold text-white`}
              >
                {contact.label}
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
      <span
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-[linear-gradient(90deg,#fb071e,#e84f78,#8b3f95)]"
      />
    </header>
  );
}
