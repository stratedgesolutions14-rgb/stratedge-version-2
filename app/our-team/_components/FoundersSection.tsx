import { founders } from "@/app/our-team/_services/ourTeam.service";
import { FoundersStage } from "@/app/our-team/_components/FoundersStage";

export function FoundersSection() {
  return (
    <section className="tw-founders" id="founders">
      <div className="tw-wrap">
        <header className="tw-split-head tw-split-head--center" data-reveal>
          <div>
            <h2 className="tw-h2 font-heading">
              Driven by purpose.
              <br />
              <span className="tw-grad tw-grad--ink">Led with heart.</span>
            </h2>
          </div>
        </header>

        <FoundersStage founders={founders} />
      </div>
    </section>
  );
}
