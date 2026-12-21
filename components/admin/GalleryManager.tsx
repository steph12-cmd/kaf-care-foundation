"use client";

import { useEffect, useState } from "react";
import { addItem, deleteItem, listItems, type Item } from "@/lib/firestore";
import PhotoPicker from "./PhotoPicker";

// Add and remove gallery photos.
export default function GalleryManager({ token }: { token: string }) {
  const [photos, setPhotos] = useState<Item[]>([]);
  const [message, setMessage] = useState("");

  async function load() {
    const items = await listItems("gallery", { cache: "no-store" });
    setPhotos(items.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))));
  }
  useEffect(() => {
    load();
  }, []);

  // Called by the photo picker after photos are uploaded. We save each one to the gallery.
  async function handleUploaded(urls: string[]) {
    setMessage("");
    try {
      for (const url of urls) await addItem("gallery", token, { url, createdAt: new Date().toISOString() });
      setMessage("Added. They will show on the Gallery page within a minute.");
      await load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  async function handleDelete(photo: Item) {
    if (!confirm("Remove this photo from the gallery?")) return;
    try {
      await deleteItem("gallery", photo.id, token);
      await load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-brand-900">Add photos to the gallery</h2>
      <p className="mt-1 text-sm text-gray-600">You can choose many photos at once.</p>
      <div className="mt-4">
        {/* photos={[]} keeps the picker empty: uploaded photos are saved straight to the gallery */}
        <PhotoPicker photos={[]} onChange={handleUploaded} />
      </div>
      {message && <p className="mt-3 text-sm text-brand-600">{message}</p>}

      <h2 className="mt-12 text-lg font-semibold text-brand-900">Photos added here</h2>
      {photos.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">No photos yet.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((photo) => (
            <div key={photo.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={String(photo.url)} alt="" className="aspect-square w-full rounded-xl object-cover" />
              <button
                onClick={() => handleDelete(photo)}
                className="absolute right-2 top-2 rounded-full bg-red-600 px-2 py-1 text-xs text-white"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
