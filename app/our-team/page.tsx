import type { Metadata } from "next";
import { TeamHeroSection } from "@/app/our-team/_components/TeamHeroSection";
import { FoundersSection } from "@/app/our-team/_components/FoundersSection";
import { CrewSection } from "@/app/our-team/_components/CrewSection";
import { TeamCtaSection } from "@/app/our-team/_components/TeamCtaSection";
import { OurTeamInteractions } from "@/app/our-team/_components/OurTeamInteractions";
import "@/app/our-team/_styles/our-team.css";

export const metadata: Metadata = {
  title: "Our Team | StratEdge Solutions",
  description: "Meet the founders and team behind StratEdge Solutions — the minds behind your next big move.",
};

export default function OurTeamPage() {
  return (
    <main className="tw-page overflow-hidden">
      <TeamHeroSection />
      <FoundersSection />
      <CrewSection />
      <TeamCtaSection />
      <OurTeamInteractions />
    </main>
  );
}
