import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/types/service.types";

type ServiceCardProps = {
  service: ServiceItem;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-zinc-100 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
      <div className="absolute inset-0 z-0 -translate-y-full bg-[linear-gradient(135deg,var(--primary),var(--tertiary-color))] transition-transform duration-700 ease-in-out group-hover:translate-y-0" />

      <div className="relative z-10">
        <Image
          src={service.iconSrc}
          alt=""
          aria-hidden="true"
          width={48}
          height={48}
          className="mb-6 h-12 w-12 object-contain transition group-hover:brightness-0 group-hover:invert"
        />

        <h3 className="text-[20px] leading-tight font-bold transition-colors group-hover:text-white">
          {service.title}
        </h3>
        <p
          className="mt-4 text-[16px] leading-8 text-zinc-600 transition-colors group-hover:text-white/90"
          style={{ fontFamily: "var(--secondary-font), sans-serif" }}
        >
          {service.description}
        </p>

        <Link
          href={service.href}
          className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-[var(--secondary-color)] transition-all duration-[400ms] ease-out delay-0 group-hover:delay-500 group-hover:text-white"
        >
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-[400ms] ease-out group-hover:translate-x-1" />
          Explore {service.title}
        </Link>
      </div>
    </article>
  );
}
