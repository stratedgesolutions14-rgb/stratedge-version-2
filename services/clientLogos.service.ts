import clientLogosData from "@/data/live/client-logos.json";
import uaeClientLogosData from "@/data/live/client-logos-uae.json";
import type { ClientLogoItem } from "@/types/clientLogo.types";

/** India client logos, from the live site snapshot (data/live/client-logos.json). */
export async function getClientLogos(): Promise<ClientLogoItem[]> {
  return clientLogosData.logos;
}

/** UAE client logos (data/live/client-logos-uae.json). */
export async function getUaeClientLogos(): Promise<ClientLogoItem[]> {
  return uaeClientLogosData.logos;
}
