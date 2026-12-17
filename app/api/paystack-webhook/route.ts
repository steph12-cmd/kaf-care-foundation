import crypto from "crypto";
import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";

// Paystack calls this address by itself every time a payment succeeds.
// We use it to email KAF about the donation.
// Set it up in your Paystack dashboard (see the README): https://yourdomain.com/api/paystack-webhook

export async function POST(request: Request) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({ ok: false, error: "Paystack is not set up yet" }, { status: 500 });
  }

  // 1. Check the message really came from Paystack.
  // Paystack signs every message with your secret key. Anyone else cannot copy that signature.
  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature") ?? "";
  const expected = crypto.createHmac("sha512", secretKey).update(rawBody).digest("hex");

  const sameLength = signature.length === expected.length;
  const matches = sameLength && crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!matches) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  // 2. We only care about successful payments
  const event = JSON.parse(rawBody);
  if (event.event !== "charge.success") {
    return NextResponse.json({ ok: true });
  }

  // 3. Pick out the details for the email
  const payment = event.data;
  const customFields: { variable_name: string; value: string }[] =
    payment.metadata?.custom_fields ?? [];
  const donorName =
    customFields.find((field) => field.variable_name === "donor_name")?.value ?? "Not given";
  const amount = (payment.amount / 100).toLocaleString("en-NG"); // kobo to Naira

  const text = [
    "A donation has been received.",
    `Name: ${donorName}`,
    `Email: ${payment.customer?.email ?? "Not given"}`,
    `Amount: ₦${amount} (${payment.currency})`,
    `Paid with: ${payment.channel ?? "Not given"}`,
    `Paid at: ${payment.paid_at ?? "Not given"}`,
    `Reference: ${payment.reference}`,
  ].join("\n\n");

  // 4. Email KAF
  try {
    await sendMail({
      subject: `New donation: ₦${amount} from ${donorName}`,
      text,
      replyTo: payment.customer?.email,
    });
    return NextResponse.json({ ok: true });
  } catch {
    // Answering with an error makes Paystack try again later
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}