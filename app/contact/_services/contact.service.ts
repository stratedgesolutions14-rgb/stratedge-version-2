import type { Metadata } from "next";
import type { ContactCallLine, ContactHeroContent } from "@/app/contact/_types/contact.types";
import { getContactEmail, getOffices } from "@/services/contactDetails.service";
import { services } from "@/services/serviceItems.service";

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

/** Every office number as its own call line, numbered when an office has more than one. */
function getCallLines(): ContactCallLine[] {
  return getOffices().flatMap(({ city, phones }) =>
    phones.map((phone, i) => ({
      name: phones.length > 1 ? `${city} ${i + 1}` : city,
      city,
      tel: phone.tel,
      label: phone.label,
    })),
  );
}

export function getContactHero(): ContactHeroContent {
  return {
    title: "Have any questions?",
    lead: "Connect with our team to explore the right digital solutions for your business. Whether you're looking for ERP software, custom application development, website development, or digital marketing services, we're ready to understand your requirements and help turn your vision into reality. Let's create something that drives your business forward.",
    email: getContactEmail(),
    lines: getCallLines(),
  };
}
