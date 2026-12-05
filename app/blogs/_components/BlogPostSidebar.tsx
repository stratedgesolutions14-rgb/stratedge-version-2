import { BlogSidebarSearch } from "@/app/blogs/_components/BlogSidebarSearch";
import { BlogSidebarRecentPosts } from "@/app/blogs/_components/BlogSidebarRecentPosts";
import { BlogSidebarServices } from "@/app/blogs/_components/BlogSidebarServices";
import { cn } from "@/lib/cn";
import type { PublicBlogPost } from "@/types/blog.types";

export type BlogPostSidebarProps = {
  currentSlug: string;
  posts: PublicBlogPost[];
  className?: string;
};

/**
 * Sidebar for single blog posts: search, recent articles, services. Responsive (stacked on small screens).
 */
export function BlogPostSidebar({ currentSlug, posts, className }: BlogPostSidebarProps) {
  return (
    <aside
      className={cn(
        "flex w-full flex-col gap-6 lg:max-w-md lg:justify-start xl:max-w-[420px]",
        className,
      )}
      aria-label="Blog tools and links"
    >
      <BlogSidebarSearch />
      <BlogSidebarRecentPosts currentSlug={currentSlug} posts={posts} />
      <BlogSidebarServices />
    </aside>
  );
}
