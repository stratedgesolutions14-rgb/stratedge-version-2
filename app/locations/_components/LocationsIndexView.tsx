import Link from "next/link";
import { MapPin } from "lucide-react";
import { getLocationNavItems } from "@/app/locations/_services/locations.service";

export async function LocationsIndexView() {
  const data = await getLocationNavItems();

  if (!data?.length) {
    return <section className="mx-auto w-full max-w-[1180px] px-4 py-16"><h1 className="text-3xl font-bold text-zinc-900">Our Locations</h1><p className="mt-3 text-zinc-600">No locations published yet.</p></section>;
  }

  return (
    <>
      <section className="relative flex min-h-[220px] flex-col items-center justify-center bg-[#f4f4ff] bg-[length:cover] bg-center bg-no-repeat py-10 md:min-h-[280px]" style={{ backgroundImage: "url('/images/breadcume.png')" }}>
        <div className="mx-auto w-full max-w-[1180px] px-4 text-center">
          <h1 className="text-3xl font-bold leading-tight text-[#2f2f3c] md:text-4xl">Our Locations</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-600">Explore our SEO and digital marketing services for businesses across India.</p>
        </div>
      </section>
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1180px] px-4">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 md:text-3xl">Find SEO services near you</h2>
            <p className="mt-3 leading-7 text-zinc-600">Choose a location to learn how StratEdge Solutions can help your business grow online.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((location) => (
              <Link key={location.slug} href={`/locations/${location.slug}`} className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--primary)]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#f5efff] text-[var(--primary)]" aria-hidden="true">
                  <MapPin className="size-5" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-zinc-900 group-hover:text-[var(--primary)]">SEO Company in {location.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">Explore location <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
