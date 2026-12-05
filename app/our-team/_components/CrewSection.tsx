import { crew } from "@/app/our-team/_services/ourTeam.service";
import { TeamOrbit } from "@/app/our-team/_components/TeamOrbit";

export function CrewSection() {
  return (
    <section className="tw-crew-section">
      <div className="tw-hero__stars" aria-hidden="true" />
      <div className="tw-wrap">
        <header className="tw-center-head" data-reveal>
          <h2 className="tw-h2 tw-h2--light font-heading">
            Many minds <span className="tw-grad">in orbit.</span>
          </h2>
          <p>
            Every project gets the whole system — strategists, designers, developers and marketers moving around
            one goal. Faces are being revealed one by one.
          </p>
        </header>

        <TeamOrbit crew={crew} />
      </div>
    </section>
  );
}
