import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

type ProcessStep = {
  title: string;
  description: string;
  icon?: string | LucideIcon;
};

type OurProcessSectionProps = {
  heading: string;
  subtitle: string;
  steps: ProcessStep[];
};

function isLikelyIconClass(value?: string) {
  if (!value) return false;
  const normalized = value.trim();
  return normalized.includes("fi-");
}

export function OurProcessSection({ heading, subtitle, steps }: OurProcessSectionProps) {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle
          title={heading}
          className="mx-auto mb-0 max-w-2xl"
          titleClassName="text-xl font-extrabold tracking-tight text-zinc-900 md:text-3xl"
        />
        <p className="mt-3 text-center text-base text-zinc-600">{subtitle}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon && typeof step.icon !== "string" ? step.icon : null;
            const iconSrc = typeof step.icon === "string" ? step.icon : "";

            return (
              <article
                key={`${step.title}-${index}`}
                className="relative overflow-hidden rounded-[24px] border border-[var(--primary)]/25 bg-white p-6 transition-shadow duration-300 hover:shadow-[0_16px_34px_rgba(15,23,42,0.14)]"
              >
                <span className="absolute top-0 right-0 h-0 w-0 border-t-[82px] border-l-[82px] border-t-[#ff2245] border-l-transparent" />
                {step.icon ? (
                  <span className="mb-8 inline-flex size-14 items-center justify-center rounded-xl bg-[#efeff9] text-[var(--primary)]">
                    {Icon ? (
                      <Icon className="size-6" aria-hidden />
                    ) : isLikelyIconClass(iconSrc) ? (
                      <i className={`${iconSrc} text-3xl leading-none`} aria-hidden="true" />
                    ) : null}
                  </span>
                ) : null}
                <h4 className="text-xl leading-tight font-bold tracking-tight text-zinc-900 md:text-2xl">
                  {step.title}
                </h4>
                <p className="mt-4 text-sm leading-7 text-zinc-700 md:text-base">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
