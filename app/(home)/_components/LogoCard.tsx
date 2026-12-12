import Image from "next/image";
import type { ClientLogo } from "@/app/(home)/_types/home.types";

/** One client logo on a card with the brand-gradient stroke. A copy that only
 * fills out the moving strip (`repeat`) is hidden from screen readers. */
export function LogoCard({ logo, repeat = false }: { logo: ClientLogo; repeat?: boolean }) {
  return (
    <li
      className="logo-marquee__card"
      aria-hidden={repeat || undefined}
      data-repeat={repeat || undefined}
    >
      <Image
        src={logo.logoSrc}
        alt={repeat ? "" : `${logo.name} logo`}
        width={300}
        height={176}
        sizes="(max-width: 640px) 192px, 272px"
        draggable={false}
      />
    </li>
  );
}
