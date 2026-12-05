import Link from "next/link";
import type { BreadcrumbItem } from "@/components/ui/PageBreadcrumbHero";

type ServicePageHeroProps = {
  title: string;
  breadcrumbs: BreadcrumbItem[];
};

export function ServicePageHero({
  title,
  breadcrumbs,
}: ServicePageHeroProps) {
  const words = title.trim().split(/\s+/);
  const accent = words.pop() ?? title;
  const heading = words.join(" ");

  return (
    <section className="location-hero relative isolate overflow-hidden bg-[#080f2b] text-white">
      <div className="location-hero-grid absolute inset-0 -z-10" />
      <div className="location-hero-glow location-hero-glow--one absolute -right-24 -top-40 -z-10 size-[32rem] rounded-full" />
      <div className="location-hero-glow location-hero-glow--two absolute -bottom-56 -left-40 -z-10 size-[32rem] rounded-full" />
      <div className="mx-auto grid min-h-[440px] w-full max-w-[1180px] items-center gap-8 px-4 py-12 lg:grid-cols-[1.05fr_.95fr] lg:py-14">
        <div className="location-hero-copy relative z-10">
          <nav className="mb-9 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/65" aria-label="Breadcrumb">
            {breadcrumbs.map((item, index) => (
              <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
                {item.href && index < breadcrumbs.length - 1 ? (
                  <Link href={item.href} className="transition hover:text-white">{item.label}</Link>
                ) : (
                  <span className={index === breadcrumbs.length - 1 ? "text-white" : undefined}>{item.label}</span>
                )}
                {index < breadcrumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
              </span>
            ))}
          </nav>
          <h1 className="mt-2 max-w-2xl text-5xl font-extrabold leading-[1.06] tracking-tight md:text-6xl">
            {heading ? <>{heading} </> : null}<span className="location-title-accent">{accent}</span>
          </h1>
        </div>
        <div className="location-hero-art relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="location-orbit location-orbit--outer absolute inset-[4%] rounded-full border border-dashed border-white/15" />
          <div className="location-orbit location-orbit--inner absolute inset-[13%] rounded-full border border-white/10" />
          <div className="absolute inset-[14%] rounded-full bg-gradient-to-br from-[#fa4269]/30 to-[#8b4aab]/35 blur-3xl" />
          <span className="absolute right-[12%] top-[18%] z-20 size-3 rounded-full bg-[#ff7791] shadow-[0_0_24px_8px_rgba(255,119,145,.35)]" aria-hidden="true" />
          <span className="absolute bottom-[18%] left-[12%] z-20 size-2 rounded-full bg-[#c78cfa] shadow-[0_0_20px_7px_rgba(199,140,250,.3)]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
