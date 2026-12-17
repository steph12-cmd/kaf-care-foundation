import { posts } from "@/data/news";
import PageBanner from "@/components/PageBanner";
import NewsCard from "@/components/NewsCard";

export const metadata = { title: "News | KAF Care Foundation" };

export default function NewsPage() {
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
