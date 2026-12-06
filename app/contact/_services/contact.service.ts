import type { Metadata } from "next";
import type { ContactHeroContent, DialOffice } from "@/app/contact/_types/contact.types";
import { getContactEmail, getOffices } from "@/services/contactDetails.service";
import { services } from "@/services/serviceItems.service";

const CORD_HEIGHT = 260;

/**
 * A phone cord: a short straight drop, a run of coils, then straight again
 * down to the dial. Drawn once here so the page ships a plain path.
 */
function getCordPath() {
  const coils = 13;
  let path = "M20 0 V48";
  for (let i = 0; i < coils; i += 1) {
    path += " c 19 0, 19 15, 0 15 c -17 0, -17 -8, 0 -4";
  }
  return `${path} V${CORD_HEIGHT}`;
}

/** Each office with the digits to dial: its number without the country code. */
function getDialOffices(): DialOffice[] {
  return getOffices().map((office) => ({
    ...office,
    dialDigits: office.label.split(" ").slice(1).join(""),
  }));
}

export function getContactMetadata(): Metadata {
  return {
    title: "Contact Us - Get a Free Consultation | StratEdge Solutions",
    description:
      "Get in touch with StratEdge Solutions. Contact our SEO and digital marketing experts today to start growing your business online. Free consultation available.",
  };
}

/** Our services, offered as one-tap subjects on the form. */
export function getContactTopics(): string[] {
  return services.map((service) => service.title);
}

export function getContactHero(): ContactHeroContent {
  return {
    title: "Have any questions?",
    lead: "Contact our SEO and digital marketing experts today to start growing your business online. Free consultation available.",
    email: getContactEmail(),
    offices: getDialOffices(),
    cordPath: getCordPath(),
    cordHeight: CORD_HEIGHT,
  };
}
