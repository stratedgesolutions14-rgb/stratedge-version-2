import { TeamSection } from "@/app/teams/_components/TeamSection";
import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";

export default function TeamsPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Teams"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "TEAMS" },
        ]}
      />
      <TeamSection />
    </>
  );
}

