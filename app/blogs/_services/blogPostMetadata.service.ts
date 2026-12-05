import type { Metadata } from "next";
import { getPostBySlug, getPosts } from "@/services/blogs.service";

export async function getBlogPostSlugs(): Promise<string[]> {
  return (await getPosts()).map((p) => p.slug);
}

export async function buildBlogPostMetadata(slug: string): Promise<Metadata> {
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  const pageTitle = post.metaTitle.trim() || post.title;
  const pageDesc = post.metaDescription.trim() || post.excerpt;
  return {
    title: `${pageTitle} | StratEdge`,
    description: pageDesc,
  };
}
