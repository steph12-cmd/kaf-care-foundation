"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

// A small button that copies text (like an account number) to the clipboard.
export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // go back to "Copy" after 2 seconds
    } catch {
      // Clipboard not allowed: do nothing, the number is still visible
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-900"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Copied!" : "Copy account number"}
    </button>
  );
}