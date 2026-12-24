import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const BASE = "https://kafcarefoundation.org";

// The list of pages Google should know about (updates itself when you add news).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/programs", "/projects", "/snop", "/partners", "/gallery", "/news", "/volunteer", "/donate", "/contact"];
  const posts = await getAllPosts();

  return [
    ...pages.map((path) => ({ url: `${BASE}${path}` })),
    ...posts.map((post) => ({
      url: `${BASE}/news/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}