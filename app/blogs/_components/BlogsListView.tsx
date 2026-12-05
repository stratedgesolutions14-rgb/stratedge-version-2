import { Suspense } from "react";
import { BlogListSection } from "@/app/blogs/_components/BlogListSection";
import { BlogSearchResults } from "@/app/blogs/_components/BlogSearchResults";
import { getPosts } from "@/services/blogs.service";

/** All posts are prerendered; the `?q=` search filter applies in the browser. */
export async function BlogsListView() {
  const posts = await getPosts();

  return (
    <Suspense fallback={<BlogListSection posts={posts} />}>
      <BlogSearchResults posts={posts} />
    </Suspense>
  );
}
