import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageBreadcrumbHeroProps = {
  title: string;
  breadcrumbs: BreadcrumbItem[];
};

export function PageBreadcrumbHero({ title, breadcrumbs }: PageBreadcrumbHeroProps) {
  return (
    <section
      className="relative flex min-h-[220px] flex-col items-center justify-center bg-[#f4f4ff] bg-[length:cover] bg-center bg-no-repeat py-10 md:min-h-[280px]"
      style={{ backgroundImage: "url('/images/breadcume.png')" }}
    >
      <div className="relative z-[1] mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4 text-center">
        <h1
          className="text-[30px] font-bold leading-tight text-[#2f2f3c] "
          style={{ fontFamily: "var(--primary-font), sans-serif" }}
        >
          {title}
        </h1>

        <nav
          className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[14px] font-semibold uppercase tracking-wide md:text-[15px]"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-[var(--secondary-color)] transition hover:opacity-90"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={
                      isLast
                        ? "text-[#64748b]"
                        : "text-[var(--secondary-color)]"
                    }
                  >
                    {item.label}
                  </span>
                )}
                {!isLast ? (
                  <span className="text-zinc-300" aria-hidden="true">
                    &gt;
                  </span>
                ) : null}
              </span>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
