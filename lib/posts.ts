// Gives the public pages one list of news posts and gallery photos.
// It joins the posts written in the /admin page (online) with the ones in data/news.ts.
import { posts as filePosts, type Post } from "@/data/news";
import { listItems } from "@/lib/firestore";

// Public pages check for new content at most once a minute.
const REFRESH = { next: { revalidate: 60 } };

// Takes a YouTube link or a code and returns just the code.
export function youtubeCode(input: string): string {
  const match = input.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{6,})/);
  return match ? match[1] : input.trim();
}

// Every news post, newest first.
export async function getAllPosts(): Promise<Post[]> {
  const items = await listItems("posts", REFRESH);
  const online: Post[] = items.map((i) => ({
    slug: String(i.slug),
    title: String(i.title),
    date: String(i.date),
    excerpt: String(i.excerpt),
    // Blank lines in the story start a new paragraph.
    body: String(i.body ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    image: i.image ? String(i.image) : undefined,
    images: Array.isArray(i.images) && i.images.length ? i.images : undefined,
    youtube: i.youtube ? String(i.youtube) : undefined,
  }));
  return [...online, ...filePosts].sort((a, b) => b.date.localeCompare(a.date));
}

// Photos added from the /admin gallery page.
export async function getOnlineGallery(): Promise<string[]> {
  const items = await listItems("gallery", REFRESH);
  return items
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((i) => String(i.url));
}
