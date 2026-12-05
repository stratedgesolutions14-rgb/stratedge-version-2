import type { PublicBlogPost } from "@/types/blog.types";
import type { RecentPostsSelectionOptions } from "@/app/blogs/_types/blogList.types";

/**
 * Latest posts by `dateIso`, excluding the current slug, with stable de-duplication by `slug`.
 */
export function selectRecentPublishedPosts(
  posts: PublicBlogPost[],
  { excludeSlug, limit }: RecentPostsSelectionOptions,
): PublicBlogPost[] {
  const seen = new Set<string>();
  const sorted = [...posts].sort(
    (a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime(),
  );
  const out: PublicBlogPost[] = [];

  for (const p of sorted) {
    if (!p.slug || p.slug === excludeSlug) continue;
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
    if (out.length >= limit) break;
  }

  return out;
}

export function filterBlogPostsBySearchQuery(posts: PublicBlogPost[], query: string): PublicBlogPost[] {
  const t = query.trim().toLowerCase();
  if (!t) return posts;
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(t) ||
      p.excerpt.toLowerCase().includes(t) ||
      p.author.toLowerCase().includes(t),
  );
}
