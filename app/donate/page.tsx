import PageBanner from "@/components/PageBanner";
import DonateForm from "@/components/DonateForm";

export const metadata = { title: "Donate | KAF Care Foundation" };

export default function DonatePage() {
  return (
    <>
      <PageBanner
        title="Donate"
        subtitle="Your gift helps vulnerable children, youth and women to grow."
      />

      <section className="container-page grid gap-12 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-brand-900">Where your gift goes</h2>
          <ul className="mt-5 space-y-3 text-gray-600">
            <li>● Education support materials for children</li>
            <li>● Family tracing and reunification</li>
            <li>● Skills and income support for women and youth</li>
            <li>● Peace, child rights and awareness campaigns</li>
          </ul>
        </div>
        <DonateForm />
      </section>
    </>
  );
}
