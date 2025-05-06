import { Hero } from "@/components/Hero";
import { BlogsPage } from "@/components/BlogsPage";
import { blogs } from "@/lib/data/blogs";

export default function BlogPage() {
  return (
    <>
      <Hero title="Behind the Code" align="left" />
      <BlogsPage blogs={blogs} />
    </>
  );
}
