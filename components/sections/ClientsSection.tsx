import { ClientsCarousel } from "@/components/sections/ClientsCarousel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getClientLogos } from "@/services/clientLogos.service";

export async function ClientsSection() {
  const logos = await getClientLogos();

  return (
    <section className="bg-[var(--clients-section-bg)] py-10">
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle title="Our Clients" subtitle="Join Over " />
        <ClientsCarousel logos={logos} />
      </div>
    </section>
  );
}
