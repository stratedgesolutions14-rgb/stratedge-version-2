"use client";

import Image from "next/image";
import Link from "next/link";
import { PhoneCall, Rocket, ShieldCheck } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

const tabContent = {
  solution: {
    title: "Our Solution",
    description:
      "We design practical marketing systems built around research, content direction, reporting clarity, and campaign refinement so your team can move faster with less guesswork.",
    points: ["Conversion-focused planning", "Lead nurture workflows", "24/7 consultation support"],
  },
  mission: {
    title: "Our Mission",
    description:
      "Our mission is to empower businesses with data-driven marketing strategies that deliver measurable growth, long-term visibility, and a competitive edge in their market.",
    points: ["Transparent reporting & insights", "Client-first approach", "Sustainable growth strategies"],
  },
  support: {
    title: "Support",
    description:
      "We provide dedicated support throughout every stage of your campaign ' from onboarding and strategy to execution and optimization ' ensuring you're never left without guidance.",
    points: ["Dedicated account manager", "Priority response times", "Ongoing campaign monitoring"],
  },
} as const;

type AboutCompanySectionClientProps = {
  imageSrc: string;
  imageAlt: string;
  primaryCtaHref: string;
  primaryCtaLabel: string;
  sectionClassName?: string;
};

export function AboutCompanySectionClient({
  imageSrc,
  imageAlt,
  primaryCtaHref,
  primaryCtaLabel,
  sectionClassName = "bg-white",
}: AboutCompanySectionClientProps) {
  return (
    <section className={`${sectionClassName} py-10 `}>
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative w-full min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white p-2 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="aspect-square w-full overflow-hidden rounded-xl">
                <div className="relative h-full min-h-0 w-full overflow-hidden rounded-xl">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 432px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* <div className="absolute left-2 top-2 rounded-xl bg-[var(--primary-gradient)] px-3 py-2 text-white shadow-lg sm:left-0 sm:top-0 sm:px-5 sm:py-4">
              <p className="text-xs font-semibold sm:text-sm" style={{ fontFamily: "var(--primary-font), sans-serif" }}>
                The Best Marketing
              </p>
              <p className="text-xs font-semibold sm:text-sm" style={{ fontFamily: "var(--primary-font), sans-serif" }}>
                Provider
              </p>
            </div>

            <div className="absolute bottom-2 left-3 rounded-xl bg-white px-3 py-2 shadow-lg sm:bottom-3 sm:left-6 sm:px-4 sm:py-3">
              <p className="text-2xl font-bold leading-none text-[#1e2031] sm:text-3xl">20+</p>
              <p className="mt-1 text-[11px] text-[#4f4f5a] sm:text-xs">Years of campaign insight</p>
            </div> */}
          </div>

          <div className="lg:col-span-7">
            <SectionTitle
              subtitle="About Our Company"
              title="We build digital marketing systems that turn strategy into steady business growth."
              className="mx-auto mb-0 max-w-[680px] text-center md:mx-0 md:text-left"
              titleClassName="mx-auto text-[24px] leading-tight md:mx-0 md:text-[30px]"
            />
            <p className="mt-4 max-w-[720px] text-[15px] leading-7 text-[#565665]">
              Our agency combines campaign planning, creative execution, and ongoing optimization to help brands
              stand out, capture demand, and scale with measurable confidence.
            </p>

            <Tabs defaultValue="solution" className="mt-7 gap-3">
              <TabsList className="group-data-horizontal/tabs:!h-auto h-auto w-full flex-col items-stretch gap-3 rounded-xl bg-transparent p-0 sm:flex-row sm:flex-wrap sm:justify-start sm:gap-2">
                <TabsTrigger
                  value="solution"
                  className=" cursor-pointer h-11 w-full rounded-md border border-zinc-200/80 bg-white px-4 text-base text-[#63637a] sm:h-10 sm:w-auto sm:min-w-[145px] sm:px-5  sm:text-sm data-active:border-transparent data-active:[background:var(--primary-gradient)] data-active:text-white data-active:hover:text-white data-active:shadow-none"
                >
                  Our Solution
                </TabsTrigger>
                <TabsTrigger
                  value="mission"
                  className=" cursor-pointer h-11 w-full rounded-md border border-zinc-200/80 bg-white px-4 text-base text-[#63637a] sm:h-10 sm:w-auto sm:min-w-[145px] sm:px-5 sm:text-sm data-active:border-transparent data-active:[background:var(--primary-gradient)] data-active:text-white data-active:hover:text-white data-active:shadow-none"
                >
                  Our Mission
                </TabsTrigger>
                <TabsTrigger
                  value="support"
                  className=" cursor-pointer h-11 w-full rounded-md border border-zinc-200/80 bg-white px-4 text-base text-[#63637a] sm:h-10 sm:w-auto sm:min-w-[145px] sm:px-5 sm:text-sm data-active:border-transparent data-active:[background:var(--primary-gradient)] data-active:text-white data-active:hover:text-white data-active:shadow-none"
                >
                  Support
                </TabsTrigger>
              </TabsList>

              {(Object.keys(tabContent) as Array<keyof typeof tabContent>).map((key) => (
                <TabsContent
                  key={key}
                  value={key}
                  className="mt-1 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-6"
                >
                  <h3 className="text-lg font-bold text-[#2f2f3c]" style={{ fontFamily: "var(--primary-font), sans-serif" }}>
                    {tabContent[key].title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#565665]">{tabContent[key].description}</p>
                  <ul className="mt-5 grid gap-2 text-sm text-[#4e4e5a] sm:grid-cols-2 xl:grid-cols-3">
                    {tabContent[key].points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Rocket className="size-4 shrink-0 text-[var(--secondary-color)]" />
                        <span className="text-[10px] ">{point}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              ))}
            </Tabs>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href={primaryCtaHref} className="inline-block rounded-full p-[1px] [background:var(--primary-gradient)]">
                <span className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#2f2f3c] transition hover:bg-zinc-50 sm:px-6">
                  <ShieldCheck className="mr-2 size-4 text-[var(--secondary-color)]" />
                  {primaryCtaLabel}
                </span>
              </Link>
              <Link href="tel:+918056747883" className="inline-flex items-center gap-3 text-[#2f2f3c]">
                <span className="inline-flex size-10 items-center justify-center rounded-full [background:var(--primary-gradient)] text-white">
                  <PhoneCall className="size-4" />
                </span>
                <span className="text-sm font-semibold leading-tight">
                  <span className="block text-[11px] font-medium uppercase text-[#767683]">Call us now</span>
                  +91 8056747883
                </span>
              </Link>
         
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
