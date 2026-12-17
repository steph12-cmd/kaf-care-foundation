import { programs } from "@/data/programs";
import { strategies } from "@/data/site";
import PageBanner from "@/components/PageBanner";
import ProgramCard from "@/components/ProgramCard";
import SectionTitle from "@/components/SectionTitle";

export const metadata = { title: "Programs | KAF Care Foundation" };

export default function ProgramsPage() {
  return (
    <>
      <PageBanner
        title="Programs and areas of focus"
        subtitle="The five areas where we work to improve lives."
      />

      <section className="container-page grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => (
          <ProgramCard key={p.title} title={p.title} text={p.text} icon={p.icon} />
        ))}
      </section>

      <section className="bg-brand-50 py-16">
        <div className="container-page">
          <SectionTitle label="How we work" title="Our strategies" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {strategies.map((s) => (
              <li key={s} className="rounded-xl bg-white p-5 text-gray-700 shadow-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
