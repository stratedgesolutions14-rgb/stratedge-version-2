import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getSiteImage } from "@/services/siteImages.service";

const highlights = [
  "Lasting Results",
  "Powerful Tools",
  "Bespoke SEO Service",
  "Confidentiality",
  "Ahead Of The Curve",
  "Communication Is Key",
];

export async function WhyChooseSection() {
  const image = await getSiteImage("homeWhyChoose");

  return (
    <section className="py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative w-full min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white p-2 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="aspect-square w-full overflow-hidden rounded-xl">
                <div className="relative h-full min-h-0 w-full overflow-hidden rounded-xl">
                  <Image
                    src={image.imageUrl}
                    alt={image.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 432px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
          <SectionTitle
            subtitle="Why Choose Us?"
            title="Grow Your Business With The Power Of Digital Marketing"
            className="mb-4 text-center md:text-left"
            titleClassName="mt-2 mx-auto max-w-[560px] text-[34px] md:mx-0"
          />
          <p
            className="mt-5 text-[16px] leading-8 text-[#4a4a57]"
            style={{ fontFamily: "var(--secondary-font), sans-serif" }}
          >
            We help businesses grow online by using smart strategies, creative ideas, and powerful digital tools
            to reach more customers and improve results.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                className="group relative overflow-hidden rounded-md border border-zinc-100 border-l-[3px] border-l-[var(--secondary-color)] bg-white px-4 py-3 text-base font-bold text-[#2f2f3c] shadow-[0_6px_18px_rgba(15,23,42,0.04)]"
              >
                <span className="absolute inset-0 z-0 -translate-x-full bg-[linear-gradient(135deg,var(--primary),var(--tertiary-color))] transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
