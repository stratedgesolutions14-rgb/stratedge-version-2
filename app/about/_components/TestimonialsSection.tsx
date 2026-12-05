import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialsBlazeCarousel } from "@/app/about/_components/TestimonialsBlazeCarousel";
import { testimonials } from "@/app/about/_services/testimonials.service";

export function TestimonialsSection() {
  return (
    <section className="bg-[var(--clients-section-bg)] py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4 sm:px-5">
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Clients Say About Us"
          className="mb-10"
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[340px] lg:col-span-4 lg:mx-0 lg:max-w-[300px] xl:max-w-[320px]">
            <div className="relative aspect-[4/5] w-full min-h-[260px]">
              <Image
                src="/images/about/testmonial/testimonial-woman.png"
                alt="Team member welcoming you to read client testimonials"
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 1024px) 340px, 320px"
                priority
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <TestimonialsBlazeCarousel items={testimonials} />
          </div>
        </div>
      </div>
    </section>
  );
}
