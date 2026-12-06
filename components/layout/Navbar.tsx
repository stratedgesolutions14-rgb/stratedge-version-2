"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/Button";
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
  hasDropdown?: boolean;
};

const navItems: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Our Team", href: "/our-team" },
  { label: "Contact", href: "/contact" },
  { label: "Blogs", href: "/blogs" },
];

const baseLinkClassName =
  "group inline-flex items-center gap-1 text-md font-bold transition";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex h-20 w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] items-center justify-between gap-3 px-4">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Startedge Solutions logo"
            width={170}
            height={52}
            priority
            className="h-auto w-[170px]"
          />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <li key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`${baseLinkClassName} ${isActive(pathname, item.href) ? "text-[var(--primary)]" : "text-zinc-700 hover:text-zinc-900"}`}
                aria-haspopup={item.hasDropdown ? "menu" : undefined}
              >
                {item.label}
                {item.hasDropdown ? (
                  <ChevronDown
                    className="mt-0.5 size-3.5 transition group-hover:text-zinc-700"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full max-w-sm flex-col gap-0 p-0 sm:max-w-sm">
            <SheetHeader className="border-b border-zinc-100 p-4 text-left">
              <SheetTitle className="text-lg">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-1 flex-col py-2" aria-label="Main">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-zinc-100 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 text-base font-bold transition hover:bg-zinc-50 ${isActive(pathname, item.href) ? "text-[var(--primary)]" : "text-zinc-800 hover:text-zinc-950"}`}
                  >
                    <span className="inline-flex items-center gap-1">
                      {item.label}
                    </span>
                  </Link>
                </div>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
