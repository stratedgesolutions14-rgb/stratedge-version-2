import { wdLocations } from "@/app/services/web-development-company/_services/webDevelopmentPage.service";
import { getWebOfferingLinks, WEB_DEVELOPMENT_PATH } from "@/app/services/web-development-company/_services/webDevelopmentSeo.service";
import { LocMap } from "@/app/services/web-development-company/_components/LocMap";

export async function WdLocationsSection() {
  const offerings = await getWebOfferingLinks();
  if (!offerings.length) return null;

  return (
    <section className="wd-loc">
      <div className="wd-loc__glow" aria-hidden="true" />
      <div className="wd-wrap">
        <header className="wd-head wd-head--center" data-reveal>
          <h2 className="wd-h2 font-heading">{wdLocations.h2}</h2>
          <p className="wd-intro">{wdLocations.intro}</p>
        </header>
      </div>
      <div className="wd-wrap">
        <LocMap items={offerings} base={WEB_DEVELOPMENT_PATH} />
      </div>
    </section>
  );
}
