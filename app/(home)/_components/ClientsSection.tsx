import { LogoCard } from "@/app/(home)/_components/LogoCard";
import { LogoMarquee } from "@/app/(home)/_components/LogoMarquee";
import type { HomeClients } from "@/app/(home)/_types/home.types";

/** The client showcase: heading, line of text, then the clients of each
 * country: a moving strip for a long list, a still row for a short one. */
export function ClientsSection({ content }: { content: HomeClients }) {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="home-container">
        <header className="clients__head" data-reveal>
          <h2 id="clients-title" className="clients__title">
            {content.title}
          </h2>
          <p className="clients__text">{content.text}</p>
        </header>
        <div className="clients__regions">
          {content.regions.map((region, index) => (
            <div key={region.name} className="clients__region">
              <h3 className="clients__region-name" data-reveal>
                <span>{region.name}</span>
              </h3>
              {region.scroll ? (
                <LogoMarquee
                  logos={region.logos}
                  label={`${region.name} clients`}
                  reverse={index % 2 === 1}
                />
              ) : (
                <ul className="logo-row" aria-label={`${region.name} clients`} data-reveal>
                  {region.logos.map((logo) => (
                    <LogoCard key={logo.logoSrc} logo={logo} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
