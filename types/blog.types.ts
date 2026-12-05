/** Shape used by public blog UI */
export type PublicBlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  dateIso: string;
  imageSrc: string;
  imageAlt: string;
  body: string[];
  metaTitle: string;
  metaDescription: string;
};
