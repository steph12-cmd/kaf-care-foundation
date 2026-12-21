import { getAllPosts } from "@/lib/posts";
import PageBanner from "@/components/PageBanner";
import NewsCard from "@/components/NewsCard";

export const metadata = { title: "News | KAF Care Foundation" };

// Check for new posts at most once a minute.
export const revalidate = 60;

export default async function NewsPage() {
  const posts = await getAllPosts();
  return (
    <>
      <PageBanner title="News" subtitle="Stories and updates from KAF Care Foundation." />

      <section className="container-page grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </section>
    </>
  );
}
