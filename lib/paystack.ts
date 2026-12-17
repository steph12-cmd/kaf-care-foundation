// Asks Paystack: "did this payment really go through?"
// This runs on the server only, because it uses the SECRET key.

export type PaymentCheck = {
  // success = paid, failed = not paid, unknown = we could not reach Paystack to check
  status: "success" | "failed" | "unknown";
  amount?: number; // in Naira
};

export async function verifyPayment(reference: string): Promise<PaymentCheck> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) return { status: "unknown" };

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${secretKey}` },
        cache: "no-store", // always ask Paystack, never reuse an old answer
      }
    );
    const result = await response.json();

    // Paystack could not find this payment
    if (!result.status) return { status: "failed" };

    const payment = result.data;
    if (payment.status === "success" && payment.currency === "NGN") {
      return { status: "success", amount: payment.amount / 100 }; // Paystack uses kobo
    }
    return { status: "failed" };
  } catch {
    return { status: "unknown" }; // no internet, or Paystack is down
  }
}