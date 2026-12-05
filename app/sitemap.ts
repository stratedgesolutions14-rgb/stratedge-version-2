import type { MetadataRoute } from "next";
import { getPosts } from "@/services/blogs.service";
import { servicePageList } from "@/services/servicePages.service";

const SITE = "https://stratedgesolutions.in";


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  const staticPages = [
    page("", 1, "weekly"),
    page("/services", 0.9, "weekly"),
    page("/services/web-development-company", 0.9),
    ...servicePageList.map((c) => page(`/services/${c.slug}`, 0.9)),
    page("/about", 0.7),
    page("/portfolio", 0.7),
    page("/our-team", 0.6),
    page("/contact", 0.8),
    page("/blogs", 0.7, "weekly"),
    page("/locations", 0.6),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-of-service", 0.2, "yearly"),
  ];

  let posts: MetadataRoute.Sitemap = [];
  try {
    posts = (await getPosts()).map((p) => ({
      url: `${SITE}/blogs/${p.slug}`,
      lastModified: p.dateIso ? new Date(p.dateIso) : now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    // database unavailable — still serve the static pages
  }

  return [...staticPages, ...posts];
}
