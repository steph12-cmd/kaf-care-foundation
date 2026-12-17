import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { site } from "@/data/site";
import { verifyPayment } from "@/lib/paystack";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Thank You | KAF Care Foundation" };

// Donors land here after paying. We ask Paystack to confirm the payment before saying thank you.
export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: { reference?: string };
}) {
  const reference = searchParams.reference;
  const check = reference ? await verifyPayment(reference) : null;

  return (
    <>
      <PageBanner title="Donation" />

      <section className="container-page max-w-2xl py-16 text-center">
        {check?.status === "success" && (
          <>
            <CheckCircle2 size={64} className="mx-auto text-brand-500" />
            <h2 className="mt-6 text-3xl font-bold text-brand-900">Thank you for giving!</h2>
            <p className="mt-4 text-gray-600">
              We received your gift of{" "}
              <span className="font-semibold">₦{check.amount?.toLocaleString()}</span>. It will help
              us care for children, youth and women.
            </p>
            <p className="mt-2 text-sm text-gray-500">Reference: {reference}</p>
          </>
        )}

        {check?.status === "failed" && (
          <>
            <AlertCircle size={64} className="mx-auto text-red-500" />
            <h2 className="mt-6 text-3xl font-bold text-brand-900">Payment not completed</h2>
            <p className="mt-4 text-gray-600">
              We could not find a completed payment for this reference. You have not been charged
              for an unfinished payment. Please try again.
            </p>
          </>
        )}

        {/* No reference in the address, or Paystack could not be reached */}
        {(!check || check.status === "unknown") && (
          <>
            <AlertCircle size={64} className="mx-auto text-brand-500" />
            <h2 className="mt-6 text-3xl font-bold text-brand-900">We are checking your payment</h2>
            <p className="mt-4 text-gray-600">
              We could not confirm your payment just now. If you were charged, please contact us
              {reference ? ` with this reference: ${reference}` : ""} and we will sort it out.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              {site.phone} · {site.emails[1]}
            </p>
          </>
        )}

        <Link href="/" className="btn-primary mt-10">
          Back to home
        </Link>
      </section>
    </>
  );
}