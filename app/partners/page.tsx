import { funders, collaborators, memberships } from "@/data/partners";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";

export const metadata = { title: "Partners | KAF Care Foundation" };

// A box with a title and a list of names.
function PartnerList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-brand-900">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-gray-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-brand-500">●</span> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <>
      <PageBanner
        title="Partners and affiliations"
        subtitle="We achieve more by working together."
      />

      <section className="container-page py-16">
        <SectionTitle label="Together" title="Who we work with" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <PartnerList title="Partners and funders" items={funders} />
          <PartnerList title="Collaborating NGOs" items={collaborators} />
          <PartnerList title="Memberships" items={memberships} />
        </div>
      </section>
    </>
  );
}
