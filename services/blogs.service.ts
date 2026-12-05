import blogsData from "@/data/live/blogs.json";
import type { PublicBlogPost } from "@/types/blog.types";

// Static snapshot of the live site's published posts (data/live/blogs.json).
const posts: PublicBlogPost[] = blogsData.posts;

export async function getPosts(): Promise<PublicBlogPost[]> {
  return posts;
}

export async function getPostBySlug(slug: string): Promise<PublicBlogPost | null> {
  return posts.find((p) => p.slug === slug) ?? null;
}
