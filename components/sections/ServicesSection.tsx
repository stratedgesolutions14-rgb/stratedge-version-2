import Link from "next/link";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services } from "@/services/serviceItems.service";

type ServicesSectionProps = {
  className?: string;
  subtitle?: string;
  title?: string;
  showViewMore?: boolean;
  viewMoreHref?: string;
};

export function ServicesSection({
  className,
  subtitle = "What We Provide",
  title = "Our Services",
  showViewMore = true,
  viewMoreHref = "/services",
}: ServicesSectionProps) {
  return (
    <section className={className}>
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle title={title} subtitle={subtitle} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        {showViewMore ? (
          <div className="mt-10 flex justify-center">
            <Link
              href={viewMoreHref}
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--tertiary-color))] px-10 py-3 text-base font-bold text-white shadow-[0_12px_28px_rgba(232,79,120,0.3)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              View More
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
