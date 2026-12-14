import type { Office } from "@/types/contact.types";

const OFFICES: Office[] = [
  { city: "Coimbatore", phones: [{ tel: "+917845698242", label: "+91 78456 98242" }] },
  { city: "Bangalore", phones: [{ tel: "+919600467117", label: "+91 96004 67117" }] },
  {
    city: "UAE",
    phones: [
      { tel: "+971505938919", label: "+971 50 593 8919" },
      { tel: "+971569295910", label: "+971 56 929 5910" },
    ],
  },
];

const CONTACT_EMAIL = "info@stratedgesolutions.in";

/** StratEdge's offices and their phone numbers, as on the live site's footer. */
export function getOffices(): Office[] {
  return OFFICES;
}

export function getContactEmail(): string {
  return CONTACT_EMAIL;
}
