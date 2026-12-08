import { LogoMarquee } from "@/app/(home)/_components/LogoMarquee";
import type { HomeClients } from "@/app/(home)/_types/home.types";

/** The client showcase: heading, line of text, and the client logos. */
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
        <LogoMarquee logos={content.logos} />
      </div>
    </section>
  );
}
