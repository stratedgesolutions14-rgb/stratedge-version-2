import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import { ArticleBody } from "@/app/blogs/_components/ArticleBody";
import { BlogPostSidebar } from "@/app/blogs/_components/BlogPostSidebar";
import { getPostBySlug, getPosts } from "@/services/blogs.service";

type Props = {
  slug: string;
};

export async function BlogPostView({ slug }: Props) {
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const posts = await getPosts();


  return (
    <>
      <PageBreadcrumbHero
        title={post.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blogs" },
          { label: "ARTICLE" },
        ]}
      />

      <article className="bg-gray-100 py-10">
        <div className="mx-auto w-full max-w-[1320px] px-4 xl:max-w-[1180px] 2xl:max-w-[1120px]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-14">
            <div className="min-w-0 flex-1 lg:max-w-[800px]">
              <div
                style={{ aspectRatio: "16/10" }}
                className="relative h-[240px] w-full overflow-hidden rounded-[10px] shadow-[0_8px_28px_rgba(15,23,42,0.08)] sm:h-[320px] md:h-[400px]"
              >
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 800px, 100vw"
                />
              </div>

              <ArticleBody paragraphs={post.body} />

              <div className="mt-3">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--secondary-color)] transition hover:opacity-90"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Back to all posts
                </Link>
              </div>
            </div>

            <BlogPostSidebar currentSlug={post.slug} posts={posts} className="" />
          </div>
        </div>
      </article>
    </>
  );
}
