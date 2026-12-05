import { PageBreadcrumbHero, type BreadcrumbItem } from "@/components/ui/PageBreadcrumbHero";
import "@flaticon/flaticon-uicons/css/all/all.css";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { IndustriesWeServeSection } from "@/components/sections/IndustriesWeServeSection";
import { OurProcessSection } from "@/components/sections/OurProcessSection";
import { WebServicesFaq } from "@/components/sections/WebServicesFaq";
import type { LocationInnerPageContent } from "@/types/locationContent.types";
import { LocationDocumentPage as ImportedLocationDocumentPage } from "@/components/sections/LocationDocumentPage";
import { ServicePageHero } from "@/components/sections/ServicePageHero";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

function isLikelyIconClass(value?: string) {
  if (!value) return false;
  const normalized = value.trim();
  return normalized.includes("fi-");
}

function replaceLocationTokens(value: string, locationName: string) {
  const fallback = "{Location Name}";
  const target = locationName.trim() || fallback;
  return value.replaceAll("{Location Name}", target).replace(/coimbatore/gi, target);
}

export function LocationInnerPage({
  locationName,
  content,
  breadcrumbs,
  hideIndustriesFooter,
  heroTitle,
  showCompactBenefitsStrip,
  showWhyChooseAfterProcess,
  serviceHero,
}: {
  locationName: string;
  content: LocationInnerPageContent;
  /** When set, replaces the default Home → Locations → NAME trail */
  breadcrumbs?: BreadcrumbItem[];
  /** Web Development offering inner pages omit the sentence below the industry cards */
  hideIndustriesFooter?: boolean;
  /** When set, used as the hero H1 instead of `locationName` */
  heroTitle?: string;
  /** When set, renders compact benefits cards between Process and Why Choose */
  showCompactBenefitsStrip?: boolean;
  /** When set, renders Why Choose after Process instead of near top */
  showWhyChooseAfterProcess?: boolean;
  /** Uses the service hero design for web offering detail pages. */
  serviceHero?: boolean;
}) {
  if (content.documentPage) {
    return <ImportedLocationDocumentPage locationName={locationName} page={content.documentPage} />;
  }

  const faqTitle = "Frequently Asked Questions";
  const faqSubtitle = "Everything you need to know about our services";
  const faqItems = (content.faq.items ?? [])
    .filter((item) => item.question?.trim() && item.answer?.trim())
    .map((item) => ({
      question: replaceLocationTokens(item.question, locationName),
      answer: replaceLocationTokens(item.answer, locationName),
    }));

  const closingNoteText = replaceLocationTokens(content.closingNote.text, locationName);
  const closingNoteHighlightResolved = content.closingNote.highlight?.trim()
    ? replaceLocationTokens(content.closingNote.highlight, locationName)
    : "";

  const trail: BreadcrumbItem[] =
    breadcrumbs ??
    [
      { label: "Home", href: "/" },
      { label: "Locations", href: "/locations" },
      { label: locationName.toUpperCase() },
    ];

  const whyChooseSection = (
    <section className="bg-[var(--clients-section-bg)] py-12 md:py-14">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle
          title={content.whyChoose.heading}
          className="mx-auto mb-0 max-w-4xl"
          titleClassName="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-3xl"
        />
        <p className="mt-3 text-center text-base text-zinc-600 ">{content.whyChoose.subtitle}</p>
        <div className="mt-8 rounded-lg bg-white p-6 shadow-[0_6px_20px_rgba(0,0,0,0.08)] md:p-8">
          <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
            {content.whyChoose.points.map((point, index) => (
              <div key={`why-${index}`} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--primary)]" />
                <p className="text-base text-zinc-800 md:text-lg">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const compactBenefitsStripSection = (
    <section className="bg-gradient-to-r from-[var(--primary)] to-[var(--tertiary-color)] py-10">
      <div className="mx-auto w-full max-w-[1320px] px-4 xl:max-w-[1180px] 2xl:max-w-[1120px]">
        <SectionTitle
          title={content.compactBenefits.heading}
          className="mx-auto mb-0 max-w-5xl"
          titleClassName="text-3xl font-extrabold tracking-tight text-white md:text-4xl"
        />
  
        <p className="mt-3 text-center text-base text-white/90">
          {content.compactBenefits.subtitle}
        </p>
  
        {/* Responsive Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
          {content.compactBenefits.items.map((item, index) => (
            <article
              key={`compact-benefit-${index}`}
              className="rounded-xl border border-white/20 bg-white p-5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1"
            >
              {item.icon ? (
                <span className="mx-auto mb-3 inline-flex size-10 items-center justify-center rounded-full bg-[#f7f3ff] text-[var(--primary)]">
                  {isLikelyIconClass(item.icon) ? (
                    <i
                      className={`${item.icon} text-lg leading-none`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Image
                      src={item.icon}
                      alt={`${item.title || "Benefit"} icon`}
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] object-contain"
                    />
                  )}
                </span>
              ) : null}
  
              <p className="text-base leading-6 text-zinc-700">
                {item.description || item.title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  // const compactBenefitsStripSection = (
  //   <section className="bg-gradient-to-r from-[var(--primary)] to-[var(--tertiary-color)] py-10">
  //     <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
  //       <SectionTitle
  //         title={content.compactBenefits.heading}
  //         className="mx-auto mb-0 max-w-5xl"
  //         titleClassName="text-3xl font-extrabold tracking-tight text-white md:text-4xl"
  //       />
  //       <p className="mt-3 text-center text-base text-white/90">{content.compactBenefits.subtitle}</p>
  //       <div className="mt-8 flex flex-wrap justify-center gap-4">
  //         {content.compactBenefits.items.map((item, index) => (
  //           <article
  //             key={`compact-benefit-${index}`}
  //             className="w-full max-w-[220px] rounded-xl border border-white/20 bg-white p-5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.12)] sm:w-[220px]"
  //           >
  //             {item.icon ? (
  //               <span className="mx-auto mb-3 inline-flex size-10 items-center justify-center rounded-full bg-[#f7f3ff] text-[var(--primary)]">
  //                 {isLikelyIconClass(item.icon) ? (
  //                   <i className={`${item.icon} text-lg leading-none`} aria-hidden="true" />
  //                 ) : (
  //                   <Image
  //                     src={item.icon}
  //                     alt={`${item.title || "Benefit"} icon`}
  //                     width={18}
  //                     height={18}
  //                     unoptimized
  //                     className="size-[18px] object-contain"
  //                   />
  //                 )}
  //               </span>
  //             ) : null}
  //             <p className="text-base leading-6 text-zinc-700">{item.description || item.title}</p>
  //           </article>
  //         ))}
  //       </div>
  //     </div>
  //   </section>
  // );

  return (
    <>
      {serviceHero ? (
        <ServicePageHero
          title={heroTitle ?? locationName}
          breadcrumbs={trail}
        />
      ) : (
        <PageBreadcrumbHero title={heroTitle ?? locationName} breadcrumbs={trail} />
      )}

      <section className="bg-white py-10">
        <div className="mx-auto grid w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] gap-8 px-4 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
              {content.intro.heading}
            </h2>
            <div className="space-y-4 text-base leading-8 text-zinc-800 text-sm">
              {content.intro.paragraphs.map((paragraph, index) => (
                <p key={`intro-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
          {content.intro.imageSrc ? (
            // shadow-[12px_12px_0px_0px_#00000040]
            <div className="relative overflow-hidden rounded-[24px] ">
              <Image
                src={content.intro.imageSrc}
                alt={content.intro.imageAlt || `${locationName} introduction`}
                width={1200}
                height={800}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>

      {showWhyChooseAfterProcess ? null : whyChooseSection}

      <section className="bg-white py-10">
        <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
          <SectionTitle
            title={content.services.heading}
            className="mx-auto mb-0 max-w-4xl"
            titleClassName="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl"
          />
          <p className="mt-3 text-center text-base leading-7 text-zinc-600 ">{content.services.subtitle}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.services.items.map((item, index) => (
              <article
                key={`srv-${index}`}
                className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_4px_16px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
              >
                {item.icon ? (
                  <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-[#f5efff] text-[var(--primary)]">
                    {isLikelyIconClass(item.icon) ? (
                      <i className={`${item.icon} text-xl leading-none`} aria-hidden="true" />
                    ) : (
                      <Image
                        src={item.icon}
                        alt={`${item.title} icon`}
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 object-contain"
                      />
                    )}
                  </span>
                ) : null}
                <h4 className="text-xl font-extrabold tracking-tight text-zinc-900 md:text-2xl">{item.title}</h4>
                <p className="mt-3 text-sm leading-8 text-zinc-700 md:text-base">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <IndustriesWeServeSection
        heading={content.industries.heading}
        subtitle={content.industries.subtitle}
        items={content.industries.items}
        footerText={hideIndustriesFooter ? undefined : content.industries.footerText}
        footerHighlight={hideIndustriesFooter ? undefined : content.industries.footerHighlight}
      />

      <OurProcessSection
        heading={content.process.heading}
        subtitle={content.process.subtitle}
        steps={content.process.steps}
      />

      {showCompactBenefitsStrip ? compactBenefitsStripSection : null}

      {showWhyChooseAfterProcess ? whyChooseSection : null}

      <section className="bg-[var(--clients-section-bg)] py-10">
        <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
          <SectionTitle
            title={content.benefits.heading}
            className="mx-auto mb-0 max-w-3xl"
            titleClassName="text-2xl font-extrabold tracking-tight text-zinc-900 md:text-3xl"
          />
          <p className="mt-3 text-center text-base text-zinc-600">{content.benefits.subtitle}</p>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.05fr_1fr]">
            <div className="overflow-hidden rounded-md border border-zinc-200">
              {content.benefits.imageSrc ? (
                <Image
                  src={content.benefits.imageSrc}
                  alt={content.benefits.imageAlt || `${locationName} benefits`}
                  width={1200}
                  height={700}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex min-h-[260px] items-center justify-center bg-zinc-100 text-sm text-zinc-500">
                  Benefits image not set
                </div>
              )}
            </div>
            <div className="space-y-3">
              {content.benefits.items.map((item, index) => (
                <article
                  key={`benefit-${index}`}
                  className="flex items-start  gap-3 rounded-md border-l-4 border-[var(--primary)] bg-white px-4 py-4"
                >
                  {item.icon ? (
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center">
                      {isLikelyIconClass(item.icon) ? (
                        <i className={`${item.icon} text-lg leading-none text-[var(--primary)]`} aria-hidden="true" />
                      ) : (
                        <Image
                          src={item.icon}
                          alt={`${item.title || "Benefit"} icon`}
                          width={18}
                          height={18}
                          unoptimized
                          className="size-[18px] object-contain"
                        />
                      )}
                    </span>
                  ) : null}
                  <p className="text-base leading-7 text-zinc-800">{item.description || item.title}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-[14px] border border-[var(--primary)]/25 bg-[#f8f1f4] px-6 py-4 text-center md:px-10">
            <p className="text-sm leading-7 text-zinc-800 md:text-base">
              {closingNoteHighlightResolved
                ? closingNoteText.split(closingNoteHighlightResolved).map((part, index, arr) => (
                    <span key={`closing-note-${index}`}>
                      {part}
                      {index < arr.length - 1 ? (
                        <span className="text-[var(--primary)]">{closingNoteHighlightResolved}</span>
                      ) : null}
                    </span>
                  ))
                : closingNoteText}
            </p>
          </div>
        </div>
      </section>

      <WebServicesFaq
        title={faqTitle}
        subtitle={faqSubtitle}
        items={faqItems}
        sectionClassName="bg-white"
      />
    </>
  );
}
