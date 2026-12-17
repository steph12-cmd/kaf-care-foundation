"use client";

import { useState } from "react";
import { sendForm } from "@/lib/sendForm";

export default function ContactForm() {
  // What the visitor has typed
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // hidden spam trap, visitors never fill this

  // status: "idle" | "sending" | "done" | "error"
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stop the page from reloading
    setStatus("sending");

    const sent = await sendForm("contact", { name, email, message, website });
    setStatus(sent ? "done" : "error");
  }

  // After sending, show a thank-you message instead of the form
  if (status === "done") {
    return (
      <div className="rounded-2xl bg-brand-50 p-8 text-center">
        <p className="text-lg font-semibold text-brand-900">Thank you!</p>
        <p className="mt-2 text-sm text-gray-600">
          We have received your message and will reply soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="input"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className="input"
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        className="input h-36"
        placeholder="Your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />

      {/* Spam trap: hidden from people, bots fill it in */}
      <input
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      {status === "error" && (
        <p className="text-sm text-red-600">
          Sorry, the message could not be sent. Please email us directly.
        </p>
      )}

      <button type="submit" className="btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}