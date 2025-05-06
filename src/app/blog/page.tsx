import { Hero } from "@/components/Hero";
import { BlogsPage } from "@/components/BlogsPage";
import { getMediumPosts } from '@/lib/data/medium';

export default async function BlogPage() {
     const blogs = await getMediumPosts();
  return (
    <>
      <Hero title="Behind the Code" align="left" />
      <BlogsPage blogs={blogs} />
    </>
  );
}
