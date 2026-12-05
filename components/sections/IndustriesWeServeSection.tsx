import Image from "next/image";
import "@flaticon/flaticon-uicons/css/all/all.css";
import { SectionTitle } from "@/components/ui/SectionTitle";

type IndustryItem = {
  label: string;
  icon?: string;
};

type IndustriesWeServeSectionProps = {
  heading: string;
  subtitle: string;
  items: IndustryItem[];
  footerText?: string;
  footerHighlight?: string;
};

function isLikelyIconClass(value?: string) {
  if (!value) return false;
  const normalized = value.trim();
  return normalized.includes("fi-");
}

/** Renders footer copy with an accent span (used on inner pages and in admin preview). */
export function IndustriesFooterRichText({
  footerText,
  footerHighlight,
}: {
  footerText: string;
  footerHighlight?: string;
}) {
  const highlight = footerHighlight?.trim();
  if (!highlight) return <>{footerText}</>;

  const highlightIndex = footerText.indexOf(highlight);
  if (highlightIndex === -1) {
    return (
      <>
        {footerText} <span className="font-medium text-[var(--secondary-color)]">{highlight}</span>
      </>
    );
  }

  return (
    <>
      {footerText.slice(0, highlightIndex)}
      <span className="font-medium text-[var(--secondary-color)]">{highlight}</span>
      {footerText.slice(highlightIndex + highlight.length)}
    </>
  );
}

export function IndustriesWeServeSection({
  heading,
  subtitle,
  items,
  footerText,
  footerHighlight,
}: IndustriesWeServeSectionProps) {
  return (
    <section className="bg-[var(--clients-section-bg)] py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle
          title={heading}
          className="mx-auto mb-0 max-w-3xl"
          titleClassName="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl"
        />
        <p className="mt-3 text-center text-base text-zinc-600">{subtitle}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((item, index) => (
            <article
              key={`${item.label}-${index}`}
              className="rounded-lg border border-zinc-100 bg-white p-5 text-center shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.14)]"
            >
              {item.icon ? (
                <span className="mx-auto mb-4 inline-flex size-14 items-center justify-center rounded-full bg-[#f5efff] text-[var(--primary)]">
                  {isLikelyIconClass(item.icon) ? (
                    <i className={`${item.icon} text-2xl leading-none`} aria-hidden="true" />
                  ) : (
                    <Image
                      src={item.icon}
                      alt={`${item.label} icon`}
                      width={24}
                      height={24}
                      unoptimized
                      className="size-6 object-contain"
                    />
                  )}
                </span>
              ) : null}
              <h4 className="text-base font-semibold text-zinc-900">{item.label}</h4>
            </article>
          ))}
        </div>
        {footerText ? (
          <p className="mt-8 text-center text-base text-zinc-700">
            <IndustriesFooterRichText footerText={footerText} footerHighlight={footerHighlight} />
          </p>
        ) : null}
      </div>
    </section>
  );
}
