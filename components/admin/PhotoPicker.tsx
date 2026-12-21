"use client";

import { useState } from "react";
import { uploadPhoto } from "@/lib/cloudinary";

// Lets the admin choose photos. Each one is shrunk and uploaded, then shown as a small picture.
// `photos` is the list of photo addresses. `onChange` is called when it changes.
export default function PhotoPicker({
  photos,
  onChange,
  multiple = true,
  onBusy,
}: {
  photos: string[];
  onChange: (photos: string[]) => void;
  multiple?: boolean;
  onBusy?: (busy: boolean) => void; // tells the form when an upload is running
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // so the same file can be chosen again
    if (files.length === 0) return;
    setBusy(true);
    onBusy?.(true);
    setError("");
    try {
      const added: string[] = [];
      for (const file of files) added.push(await uploadPhoto(file));
      onChange(multiple ? [...photos, ...added] : added.slice(0, 1));
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
    onBusy?.(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {photos.map((src) => (
          <div key={src} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-20 w-20 rounded-lg object-cover" />
            <button
              type="button"
              onClick={() => onChange(photos.filter((p) => p !== src))}
              className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-red-600 text-xs text-white"
              aria-label="Remove photo"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleFiles}
        disabled={busy}
        className="mt-3 block text-sm"
      />
      {busy && <p className="mt-2 text-sm text-gray-500">Uploading photos...</p>}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
