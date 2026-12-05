import siteImages from "@/data/live/site-images.json";
import type { SiteImageEntry, SiteImageKey } from "@/types/siteImage.types";

/** Used when the snapshot has no entry for a key. */
const SITE_IMAGE_DEFAULTS: Record<SiteImageKey, SiteImageEntry> = {
  homeHeroBanner: {
    label: "Home Hero Banner",
    imageUrl: "/images/home/hero/main-banner.png",
    imageAlt: "Business growth hero",
  },
  aboutCompany: {
    label: "About Company Image",
    imageUrl: "/images/about/about.jpg",
    imageAlt: "StratEdge team collaborating on digital marketing strategy",
  },
  homeWhyChoose: {
    label: "Home Why Choose Image",
    imageUrl: "/images/home/why/why.jpg",
    imageAlt: "Why choose us",
  },
  homeFaq: {
    label: "Home FAQ Image",
    imageUrl: "/images/home/faq/faq.webp",
    imageAlt: "Frequently asked questions",
  },
};

const liveImages: Partial<Record<SiteImageKey, SiteImageEntry>> = siteImages.map;

/** A site-managed image, from the live site snapshot (data/live/site-images.json). */
export async function getSiteImage(key: SiteImageKey): Promise<SiteImageEntry> {
  return liveImages[key] ?? SITE_IMAGE_DEFAULTS[key];
}
