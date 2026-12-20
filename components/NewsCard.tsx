import Link from "next/link";
import type { Post } from "@/data/news";

// Turns "2026-12-01" into "1 December 2026"
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// One card for a news post.
export default function NewsCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="block overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* The post's main photo, or a green block if it has no photo yet */}
      {post.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt={post.title} className="h-44 w-full object-cover" />
      ) : (
        <div className="h-44 bg-gradient-to-br from-brand-500 to-brand-900" />
      )}
      <div className="p-6">
        <p className="text-xs text-gray-500">{formatDate(post.date)}</p>
        <h3 className="mt-2 font-semibold text-brand-900">{post.title}</h3>
        <p className="mt-2 text-sm text-gray-600">{post.excerpt}</p>
        <p className="mt-4 text-sm font-semibold text-brand-500">Read more →</p>
      </div>
    </Link>
  );
}