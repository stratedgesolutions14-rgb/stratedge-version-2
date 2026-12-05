export type SiteImageKey = "homeHeroBanner" | "aboutCompany" | "homeWhyChoose" | "homeFaq";

export type SiteImageEntry = {
  label: string;
  imageUrl: string;
  imagePublicId?: string;
  imageAlt: string;
};
