import type { Office } from "@/types/contact.types";

const OFFICES: Office[] = [
  { city: "Coimbatore", tel: "+917845698242", label: "+91 78456 98242" },
  { city: "Bangalore", tel: "+919600467117", label: "+91 96004 67117" },
  { city: "UAE", tel: "+971569295910", label: "+971 56 929 5910" },
];

const CONTACT_EMAIL = "info@stratedgesolutions.in";

/** StratEdge's offices and their phone numbers, as on the live site's footer. */
export function getOffices(): Office[] {
  return OFFICES;
}

export function getContactEmail(): string {
  return CONTACT_EMAIL;
}
