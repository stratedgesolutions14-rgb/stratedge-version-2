import Link from "next/link";
import type { PublicBlogPost } from "@/types/blog.types";
import { BlogPostCard } from "@/app/blogs/_components/BlogPostCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/cn";
import { filterBlogPostsBySearchQuery } from "@/app/blogs/_services/blogList.service";

type BlogListSectionProps = {
  className?: string;
  subtitle?: string;
  title?: string;
  posts: PublicBlogPost[];
  /** From the `/blogs?q=…` URL; filters the posts in the browser */
  searchQuery?: string;
};

export function BlogListSection({
  className,
  subtitle = "Our Blog",
  title = "Latest News & Articles",
  posts,
  searchQuery = "",
}: BlogListSectionProps) {
  const list = posts;
  const filtered = filterBlogPostsBySearchQuery(list, searchQuery);
  const showEmpty = list.length === 0;
  const trimmedQuery = searchQuery.trim();
  const showNoMatches = list.length > 0 && trimmedQuery.length > 0 && filtered.length === 0;

  return (
    <section className={cn("bg-white py-10", className)}>
      <div className="mx-auto w-full max-w-[1320px] xl:max-w-[1180px] 2xl:max-w-[1120px] px-4">
        <SectionTitle subtitle={subtitle} title={title} />

        <div aria-live="polite" className="min-h-[280px]">
          {showEmpty ? (
            <p className="py-16 text-center text-zinc-600">No posts yet. Check back soon.</p>
          ) : showNoMatches ? (
            <p className="py-16 text-center text-zinc-600">
              No articles match{" "}
              <span className="font-semibold text-zinc-800">&quot;{trimmedQuery}&quot;</span>. Try another
              search term or{" "}
              <Link href="/blogs" className="font-semibold text-[var(--secondary-color)] underline-offset-4 hover:underline">
                browse all posts
              </Link>
              .
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filtered.map((post) => (
                <li key={post.slug}>
                  <BlogPostCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
