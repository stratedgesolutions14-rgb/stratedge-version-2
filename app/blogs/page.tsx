import type { Metadata } from "next";
import { PageBreadcrumbHero } from "@/components/ui/PageBreadcrumbHero";
import { BlogsListView } from "@/app/blogs/_components/BlogsListView";

export const metadata: Metadata = {
  title: "Blog - Digital Marketing & SEO Insights | StratEdge Solutions",
  description:
    "Explore the latest digital marketing insights, SEO tips, web development trends, and industry news on the StratEdge Solutions blog.",
};

export default function BlogsPage() {
  return (
    <>
      <PageBreadcrumbHero
        title="Blog"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "BLOG" },
        ]}
      />
      <BlogsListView />
    </>
  );
}
