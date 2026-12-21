"use client";

import { useEffect, useState } from "react";
import { addItem, deleteItem, listItems, updateItem, type Item } from "@/lib/firestore";
import { youtubeCode } from "@/lib/posts";
import PhotoPicker from "./PhotoPicker";

// An empty form. The date starts as today.
const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = () => ({ title: "", date: today(), excerpt: "", body: "", youtube: "", photos: [] as string[] });

// Turns a title into a web address part: "Hello World!" -> "hello-world-x7k2"
function makeSlug(title: string) {
  const words = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${words || "post"}-${Math.random().toString(36).slice(2, 6)}`;
}

// Add, edit and delete news stories.
export default function PostsManager({ token }: { token: string }) {
  const [posts, setPosts] = useState<Item[]>([]);
  const [form, setForm] = useState(emptyForm());
  const [editingId, setEditingId] = useState(""); // empty = adding a new post
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false); // true while photos are uploading

  async function load() {
    const items = await listItems("posts", { cache: "no-store" });
    setPosts(items.sort((a, b) => String(b.date).localeCompare(String(a.date))));
  }
  useEffect(() => {
    load();
  }, []);

  function set(field: string, value: string) {
    setForm({ ...form, [field]: value });
  }

  // Fill the form with an existing post so it can be changed.
  function startEdit(post: Item) {
    setEditingId(post.id);
    setForm({
      title: String(post.title),
      date: String(post.date),
      excerpt: String(post.excerpt),
      body: String(post.body ?? ""),
      youtube: String(post.youtube ?? ""),
      photos: [String(post.image ?? ""), ...((post.images as string[]) ?? [])].filter(Boolean),
    });
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId("");
    setForm(emptyForm());
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    // The first photo is the main one. The rest show under the story.
    const values = {
      title: form.title.trim(),
      date: form.date,
      excerpt: form.excerpt.trim(),
      body: form.body.trim(),
      youtube: form.youtube ? youtubeCode(form.youtube) : "",
      image: form.photos[0] ?? "",
      images: form.photos.slice(1),
    };
    try {
      if (editingId) await updateItem("posts", editingId, token, values);
      else await addItem("posts", token, { ...values, slug: makeSlug(values.title) });
      setMessage(editingId ? "Saved. The site updates within a minute." : "Posted. It will show on the site within a minute.");
      cancelEdit();
      await load();
    } catch (err) {
      setMessage((err as Error).message);
    }
    setBusy(false);
  }

  async function handleDelete(post: Item) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    try {
      await deleteItem("posts", post.id, token);
      await load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand-900">{editingId ? "Edit story" : "Add a story"}</h2>
      <form onSubmit={handleSave} className="mt-4 space-y-4">
        <input className="input" placeholder="Title" required value={form.title} onChange={(e) => set("title", e.target.value)} />
        <input className="input" type="date" required value={form.date} onChange={(e) => set("date", e.target.value)} />
        <textarea
          className="input"
          rows={2}
          placeholder="Short summary (shows on the news card)"
          required
          value={form.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
        />
        <textarea
          className="input"
          rows={8}
          placeholder="The full story. Leave a blank line between paragraphs."
          required
          value={form.body}
          onChange={(e) => set("body", e.target.value)}
        />
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-700">Photos (the first one is the main photo)</p>
          <PhotoPicker photos={form.photos} onChange={(photos) => setForm({ ...form, photos })} onBusy={setUploading} />
        </div>
        <input
          className="input"
          placeholder="YouTube link (optional)"
          value={form.youtube}
          onChange={(e) => set("youtube", e.target.value)}
        />
        <div className="flex gap-3">
          <button className="btn-primary" disabled={busy || uploading}>
            {uploading ? "Uploading photos..." : busy ? "Saving..." : editingId ? "Save changes" : "Publish story"}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="btn-outline">
              Cancel
            </button>
          )}
        </div>
        {message && <p className="text-sm text-brand-600">{message}</p>}
      </form>

      <h2 className="mt-12 text-lg font-semibold text-brand-900">Stories added here</h2>
      {posts.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">Nothing yet. Stories written on this page will be listed here.</p>
      ) : (
        <ul className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-100">
          {posts.map((post) => (
            <li key={post.id} className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold text-brand-900">{post.title}</p>
                <p className="text-xs text-gray-500">{post.date}</p>
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                <button onClick={() => startEdit(post)} className="text-brand-500">Edit</button>
                <button onClick={() => handleDelete(post)} className="text-red-600">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
