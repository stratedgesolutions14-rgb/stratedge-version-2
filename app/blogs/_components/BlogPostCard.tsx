import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { PublicBlogPost } from "@/types/blog.types";

type BlogPostCardProps = {
  post: PublicBlogPost;
};

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
      <Link href={`/blogs/${post.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
        <Image
          src={post.imageSrc}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-y-1 text-[13px] text-zinc-600 md:text-[14px]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 text-[var(--secondary-color)]" aria-hidden="true" />
            <time dateTime={post.dateIso}>{post.date}</time>
          </span>
        </div>

        <h2
          className="mt-3 text-[18px] font-bold leading-snug text-[#2f2f3c] md:text-[19px]"
          style={{ fontFamily: "var(--primary-font), sans-serif" }}
        >
          <Link
            href={`/blogs/${post.slug}`}
            className="transition hover:text-[var(--secondary-color)]"
          >
            {post.title}
          </Link>
        </h2>

        <p
          className="mt-3 flex-1 text-[15px] leading-7 text-zinc-600"
          style={{ fontFamily: "var(--secondary-font), sans-serif" }}
        >
          {post.excerpt}
        </p>

        <Link
          href={`/blogs/${post.slug}`}
          className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--secondary-color)] transition hover:opacity-90"
        >
           {/* {post.title} */}
          Read More
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
