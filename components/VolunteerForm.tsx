"use client";

import { useState } from "react";
import { sendForm } from "@/lib/sendForm";

// States where KAF works. Visitors pick one.
const states = ["Kano", "Kwara", "Yobe", "Other"];

export default function VolunteerForm() {
  // What the visitor has typed
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("Kano");
  const [reason, setReason] = useState("");
  const [website, setWebsite] = useState(""); // hidden spam trap, visitors never fill this

  // status: "idle" | "sending" | "done" | "error"
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const sent = await sendForm("volunteer", { name, email, phone, state, reason, website });
    setStatus(sent ? "done" : "error");
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-brand-50 p-8 text-center">
        <p className="text-lg font-semibold text-brand-900">Welcome to the team!</p>
        <p className="mt-2 text-sm text-gray-600">
          Thank you for signing up. We will contact you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="input"
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className="input"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        className="input"
        type="tel"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <select className="input" value={state} onChange={(e) => setState(e.target.value)}>
        {states.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <textarea
        className="input h-32"
        placeholder="Why do you want to volunteer?"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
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
          Sorry, we could not send your sign-up. Please email us directly.
        </p>
      )}

      <button type="submit" className="btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Sign up"}
      </button>
    </form>
  );
}