import Link from "next/link";
import type { PublicBlogPost } from "@/types/blog.types";
import { selectRecentPublishedPosts } from "@/app/blogs/_services/blogList.service";
import { cn } from "@/lib/cn";

export type BlogSidebarRecentPostsProps = {
  currentSlug: string;
  posts: PublicBlogPost[];
  className?: string;
};

export function BlogSidebarRecentPosts({ currentSlug, posts, className }: BlogSidebarRecentPostsProps) {
  const recent = selectRecentPublishedPosts(posts, { excludeSlug: currentSlug, limit: 5 });

  return (
    <section
      className={cn(
        "rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-[0_10px_40px_rgba(15,23,42,0.06)]",
        className,
      )}
      aria-labelledby="recent-blogs-heading"
    >
      <h2
        id="recent-blogs-heading"
        className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500"
        style={{ fontFamily: "var(--secondary-font), sans-serif" }}
      >
        Recent Blogs
      </h2>

      <div aria-live="polite" className="mt-4">
        {recent.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 px-3 py-4 text-center text-sm text-zinc-600">
            No recent blogs available
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {recent.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group block rounded-xl border border-zinc-100 bg-zinc-50/40 px-3.5 py-3 shadow-sm shadow-zinc-900/5 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--secondary-color)]/35 hover:bg-white hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary-color)]"
                >
                  <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#2f2f3c] transition group-hover:text-[var(--secondary-color)]">
                    {post.title}
                  </span>
                  <span className="mt-1.5 flex items-center gap-2 text-[12px] font-medium uppercase tracking-wide text-zinc-500">
                    <time dateTime={post.dateIso}>{post.date}</time>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
