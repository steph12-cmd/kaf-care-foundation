import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";

// This runs on the server (never in the visitor's browser), so the email password stays secret.
// The Contact form and Volunteer form both send their details here.

// The fields we accept from each form, and the label shown in the email
const forms = {
  contact: {
    subject: "New message from the website",
    fields: { name: "Name", email: "Email", message: "Message" },
  },
  volunteer: {
    subject: "New volunteer sign-up",
    fields: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      state: "State",
      reason: "Why they want to volunteer",
    },
  },
};

export async function POST(request: Request) {
  const body = await request.json();

  // Spam trap: real visitors never see this hidden field, bots fill it in.
  // If it has text, pretend everything worked but send nothing.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  // Which form is this?
  const form =
    body.type === "contact" || body.type === "volunteer"
      ? forms[body.type as "contact" | "volunteer"]
      : null;
  if (!form) {
    return NextResponse.json({ ok: false, error: "Unknown form" }, { status: 400 });
  }

  // Build the email text, one line per field
  const lines = Object.entries(form.fields).map(([key, label]) => {
    const value = String(body[key] ?? "").slice(0, 3000); // keep it a sensible length
    return `${label}: ${value}`;
  });

  try {
    await sendMail({
      subject: `${form.subject}: ${String(body.name ?? "").slice(0, 100)}`,
      text: lines.join("\n\n"),
      replyTo: String(body.email ?? ""), // pressing Reply answers the visitor
    });
    return NextResponse.json({ ok: true });
  } catch {
    // Most likely the email settings are missing or wrong
    return NextResponse.json({ ok: false, error: "Could not send email" }, { status: 500 });
  }
}