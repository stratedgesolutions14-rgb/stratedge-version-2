import { BlogPostView } from "@/app/blogs/_components/BlogPostView";
import { buildBlogPostMetadata, getBlogPostSlugs } from "@/app/blogs/_services/blogPostMetadata.service";

type Props = { params: Promise<{ slug: string }> };

/** Only the posts in the snapshot exist; any other slug is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getBlogPostSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return buildBlogPostMetadata((await params).slug);
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogPostView slug={(await params).slug} />;
}
