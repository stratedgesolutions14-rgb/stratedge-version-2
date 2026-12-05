"use client";

import { useSearchParams } from "next/navigation";
import { BlogListSection } from "@/app/blogs/_components/BlogListSection";
import type { PublicBlogPost } from "@/types/blog.types";

type BlogSearchResultsProps = {
  posts: PublicBlogPost[];
};

/** Filters the prerendered post list by `/blogs?q=…` in the browser. */
export function BlogSearchResults({ posts }: BlogSearchResultsProps) {
  const searchQuery = useSearchParams().get("q") ?? "";
  return <BlogListSection posts={posts} searchQuery={searchQuery} />;
}
