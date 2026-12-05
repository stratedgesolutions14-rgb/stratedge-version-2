import type { PortfolioItem } from "@/app/portfolio/_types/portfolio.types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PortfolioItemCard } from "@/app/portfolio/_components/PortfolioItemCard";
import { getPortfolioItems } from "@/app/portfolio/_services/portfolio.service";
import { cn } from "@/lib/cn";

type PortfolioListSectionProps = {
  className?: string;
};

export async function PortfolioListSection({ className }: PortfolioListSectionProps) {
  const list: PortfolioItem[] = await getPortfolioItems();

  return (
    <section className={cn("bg-white py-10", className)}>
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle subtitle="Our Work" title="Portfolio Projects" />

        <div aria-live="polite" className="min-h-[280px]">
          {list.length === 0 ? (
            <p className="py-16 text-center text-zinc-600">No portfolio projects published yet.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {list.map((item) => (
                <li key={item.id}>
                  <PortfolioItemCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
