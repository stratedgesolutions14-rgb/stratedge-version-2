import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { PortfolioItem } from "@/app/portfolio/_types/portfolio.types";

type Props = {
  item: PortfolioItem;
};

export function PortfolioItemCard({ item }: Props) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[10px] border border-zinc-200/80 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className="relative overflow-hidden border-b border-zinc-200 bg-zinc-50">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt}
          width={800}
          height={500}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h2
          className="text-[19px] leading-snug font-bold text-[#2f2f3c]"
          style={{ fontFamily: "var(--primary-font), sans-serif" }}
        >
          {item.companyName}
        </h2>
        <a
          href={item.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--secondary-color)] transition hover:opacity-90"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
          Visit Live Site
        </a>
      </div>
    </article>
  );
}

