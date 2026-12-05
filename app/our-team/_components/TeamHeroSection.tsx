import Link from "next/link";
import { teamServices } from "@/app/our-team/_services/ourTeam.service";
import { SplitWords } from "@/app/our-team/_components/SplitWords";
import { Marquee } from "@/app/our-team/_components/Marquee";

export function TeamHeroSection() {
  return (
    <section className="tw-hero">
      <div className="tw-hero__stars" aria-hidden="true" />
      <div className="tw-hero__aurora" aria-hidden="true" />

      <div className="tw-wrap tw-hero__top">
        <nav className="tw-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Our Team</span>
        </nav>

        <h1 className="tw-hero__title font-heading">
          <SplitWords text="The minds behind" />
          <br />
          <SplitWords text="your next big move." start={3} className="tw-grad" />
        </h1>

        <p className="tw-hero__lead">
          A team crafting strategy, design and technology for brands that want to be seen everywhere.
        </p>
      </div>

      <Marquee words={teamServices} />
    </section>
  );
}
