import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/types/service.types";
import { services } from "@/services/serviceItems.service";
import { cn } from "@/lib/cn";

export type BlogSidebarServicesProps = {
  className?: string;
  /** Override default service list when testing or CMS-driven data is added later */
  items?: ServiceItem[];
};

export function BlogSidebarServices({ className, items = services }: BlogSidebarServicesProps) {
  if (items.length === 0) {
    return (
      <section
        className={cn(
          "rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-[0_10px_40px_rgba(15,23,42,0.06)]",
          className,
        )}
        aria-labelledby="sidebar-services-heading"
      >
        <h2 id="sidebar-services-heading" className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
          Services
        </h2>
        <p className="mt-4 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 px-3 py-4 text-center text-sm text-zinc-600">
          No services to display yet.
        </p>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-[0_10px_40px_rgba(15,23,42,0.06)]",
        className,
      )}
      aria-labelledby="sidebar-services-heading"
    >
      <h2
        id="sidebar-services-heading"
        className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500"
        style={{ fontFamily: "var(--secondary-font), sans-serif" }}
      >
        Services
      </h2>

      <nav aria-label="Company services" className="mt-4">
        <ul className="flex flex-col gap-2">
          {items.map((service) => (
            <li key={service.href}>
              <Link
                href={service.href}
                className="group flex gap-3 rounded-xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50 px-3.5 py-3 shadow-sm shadow-zinc-900/5 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--secondary-color)]/40 hover:shadow-[0_14px_36px_rgba(15,23,42,0.09)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary-color)]"
              >
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-zinc-200/80 transition group-hover:ring-[var(--secondary-color)]/35">
                  <Image
                    src={service.iconSrc}
                    alt=""
                    width={32}
                    height={32}
                    className="object-contain"
                    aria-hidden={true}
                  />
                </span>
                <span className="min-w-0 flex-1 py-1">
                  <span
                    className="block text-[15px] font-semibold leading-snug text-[#2f2f3c] transition group-hover:text-[var(--secondary-color)]"
                    style={{ fontFamily: "var(--primary-font), sans-serif" }}
                  >
                    {service.title}
                  </span>
                  <span
                    className="mt-0.5 block line-clamp-2 text-[13px] leading-relaxed text-zinc-600"
                    style={{ fontFamily: "var(--secondary-font), sans-serif" }}
                  >
                    {service.description}
                  </span>
                </span>
                <span
                  className="mt-3 hidden shrink-0 text-zinc-300 transition group-hover:text-[var(--secondary-color)] sm:block"
                  aria-hidden
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="-translate-x-1 translate-y-px transition duration-300 group-hover:translate-x-0">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
