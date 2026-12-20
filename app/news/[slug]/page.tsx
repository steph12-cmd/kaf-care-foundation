import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/news";
import { formatDate } from "@/components/NewsCard";

// Tell Next.js which posts exist, so it builds a page for each one.
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  // Find the post that matches the web address
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl py-16">
      <Link href="/news" className="text-sm font-semibold text-brand-500">
        ← Back to news
      </Link>
      <p className="mt-6 text-sm text-gray-500">{formatDate(post.date)}</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-900 md:text-4xl">{post.title}</h1>

      {/* Main photo */}
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt={post.title}
          className="mt-8 aspect-video w-full rounded-2xl object-cover"
        />
      )}

      {/* The story */}
      <div className="mt-8 space-y-5 leading-relaxed text-gray-700">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {/* More photos */}
      {post.images && post.images.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {post.images.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          ))}
        </div>
      )}

      {/* YouTube video */}
      {post.youtube && (
        <div className="mt-10 aspect-video overflow-hidden rounded-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${post.youtube}`}
            title={post.title}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      )}
    </article>
  );
}