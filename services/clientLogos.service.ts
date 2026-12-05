import clientLogosData from "@/data/live/client-logos.json";
import type { ClientLogoItem } from "@/types/clientLogo.types";

/** Client logos, from the live site snapshot (data/live/client-logos.json). */
export async function getClientLogos(): Promise<ClientLogoItem[]> {
  return clientLogosData.logos;
}
