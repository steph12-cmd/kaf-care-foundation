"use client";

import { useState } from "react";
import Script from "next/script";

// Quick amounts in Naira
const amounts = [2000, 5000, 10000, 20000];

// Tell TypeScript that Paystack's script adds PaystackPop to the browser window
declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: Record<string, unknown>) => { openIframe: () => void };
    };
  }
}

export default function DonateForm() {
  const [amount, setAmount] = useState(5000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;

  function handleDonate(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Paystack key missing, or the Paystack script has not loaded yet
    if (!publicKey) {
      setError("Online giving is not switched on yet. Please contact us to donate.");
      return;
    }
    if (!window.PaystackPop) {
      setError("Payment is still loading. Please try again in a moment.");
      return;
    }

    // Open the Paystack pop-up.
    // Paystack wants the amount in kobo, so we multiply Naira by 100.
    const popup = window.PaystackPop.setup({
      key: publicKey,
      email,
      amount: Math.round(amount) * 100,
      currency: "NGN",
      ref: "KAF-" + Date.now(),
      // The donor's name travels with the payment, so it can be put in the email to KAF
      metadata: {
        custom_fields: [{ display_name: "Donor name", variable_name: "donor_name", value: name }],
      },
      // Payment worked: go to the thank-you page, which checks it with Paystack
      callback: (response: { reference: string }) => {
        window.location.href = `/donate/thank-you?reference=${response.reference}`;
      },
      onClose: () => {}, // visitor closed the pop-up
    });
    popup.openIframe();
  }

  return (
    <form onSubmit={handleDonate} className="space-y-5">
      {/* Paystack's own script, loaded once */}
      <Script src="https://js.paystack.co/v1/inline.js" strategy="lazyOnload" />

      <div>
        <p className="mb-2 text-sm font-semibold text-brand-900">Choose an amount (₦)</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {amounts.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => setAmount(a)}
              className={
                "rounded-lg border-2 py-3 text-sm font-semibold " +
                (amount === a
                  ? "border-brand-500 bg-brand-50 text-brand-900"
                  : "border-gray-200 text-gray-600")
              }
            >
              ₦{a.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <input
        className="input"
        type="number"
        min={100}
        placeholder="Or type your own amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        required
      />

      <input
        className="input"
        placeholder="Your full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="input"
        type="email"
        placeholder="Your email (for the receipt)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button type="submit" className="btn-primary w-full">
        Donate ₦{amount.toLocaleString()}
      </button>

      <p className="text-center text-xs text-gray-500">
        Payments are processed securely by Paystack.
      </p>
    </form>
  );
}