import portfolioData from "@/data/live/portfolio.json";
import type { PortfolioItem } from "@/app/portfolio/_types/portfolio.types";

/** Portfolio projects, from the live site snapshot (data/live/portfolio.json). */
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  return portfolioData.items;
}
