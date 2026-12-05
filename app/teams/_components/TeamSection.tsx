export function TeamSection() {
  return (
    <section className="team-members-section relative overflow-hidden bg-[#faf8fc] py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 size-96 rounded-full bg-[#f7dce7]/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-[#e9ddf4]/70 blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <div className="team-section-heading mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="team-kicker">The people behind the work</span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-.04em] text-[#202035] md:text-5xl">
            Meet our <span className="team-gradient-text team-gradient-text--light">team</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#686779] md:text-lg">
            More team members will be introduced here soon.
          </p>
        </div>

        <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-2">
          {Array.from({ length: 4 }, (_, index) => (
            <article key={index} className="coming-profile w-full max-w-[240px] text-center">
              <div aria-hidden="true" className="coming-profile__visual">
                <div className="coming-profile__orbit coming-profile__orbit--outer" />
                <div className="coming-profile__orbit coming-profile__orbit--inner" />
                <div className="coming-profile__person">
                  <span className="coming-profile__head" />
                  <span className="coming-profile__body" />
                </div>
                <span className="coming-profile__star">{"\u2726"}</span>
              </div>
              <p className="mt-8 text-sm font-bold uppercase tracking-[.16em] text-[#94439d]">Coming soon</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
