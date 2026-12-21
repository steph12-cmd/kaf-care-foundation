"use client";

import { useState } from "react";
import { firebaseReady, signIn } from "@/lib/firestore";
import PostsManager from "@/components/admin/PostsManager";
import GalleryManager from "@/components/admin/GalleryManager";

// The private page for adding news and photos. Address: /admin
export default function AdminPage() {
  const [token, setToken] = useState(""); // empty = not signed in
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"news" | "gallery">("news");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      setToken(await signIn(email, password));
      setPassword("");
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  function signOut() {
    setToken("");
  }

  // 1. Firebase details are missing from the env file
  if (!firebaseReady) {
    return (
      <div className="container-page max-w-lg py-20">
        <h1 className="text-2xl font-bold text-brand-900">Admin is not set up yet</h1>
        <p className="mt-3 text-gray-600">
          Add the Firebase details to the env file, as explained in ADMIN-SETUP.md.
        </p>
      </div>
    );
  }

  // 2. Not signed in: show the login form
  if (!token) {
    return (
      <div className="container-page max-w-md py-20">
        <h1 className="text-2xl font-bold text-brand-900">Admin login</h1>
        <p className="mt-2 text-sm text-gray-600">For KAF staff only.</p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            className="input"
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  // 3. Signed in: show the news and gallery managers
  return (
    <div className="container-page max-w-4xl py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-900">Admin</h1>
        <button onClick={signOut} className="text-sm font-semibold text-brand-500">
          Sign out
        </button>
      </div>

      <div className="mt-6 flex gap-2 border-b border-gray-200">
        {(["news", "gallery"] as const).map((name) => (
          <button
            key={name}
            onClick={() => setTab(name)}
            className={`px-4 py-2 text-sm font-semibold capitalize ${
              tab === name ? "border-b-2 border-brand-500 text-brand-900" : "text-gray-500"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "news" ? <PostsManager token={token} /> : <GalleryManager token={token} />}
      </div>
    </div>
  );
}
