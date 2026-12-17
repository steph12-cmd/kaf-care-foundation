import { site, objectives } from "@/data/site";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import TeamCard from "@/components/TeamCard";
import { team } from "@/data/team";

export const metadata = { title: "About Us | KAF Care Foundation" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About us" subtitle="Who we are and what we believe." />

      {/* Vision, mission, goal */}
      <section className="container-page grid gap-6 py-16 md:grid-cols-3">
        {[
          { title: "Our vision", text: site.vision },
          { title: "Our mission", text: site.mission },
          { title: "Our goal", text: site.goal },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl bg-brand-50 p-6">
            <h2 className="text-xl font-bold text-brand-900">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Core values */}
      <section className="container-page pb-16">
        <SectionTitle label="What guides us" title="Our core values" />
        <div className="mt-6 flex flex-wrap gap-3">
          {site.values.map((v) => (
            <span key={v} className="rounded-full bg-brand-900 px-5 py-2 text-sm text-white">
              {v}
            </span>
          ))}
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-brand-50 py-16">
        <div className="container-page">
          <SectionTitle label="Why we exist" title="Our objectives" />
          <ol className="mt-8 space-y-4">
            {objectives.map((text, index) => (
              <li key={text} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-gray-700">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Governance and registration */}
      <section className="container-page py-16">
        <SectionTitle label="How we are run" title="Governance and registration" />
        <p className="mt-5 max-w-3xl text-gray-600">{site.governance}</p>
        <p className="mt-4 max-w-3xl text-gray-600">{site.registration}</p>
      </section>

      {/* Team: edit the people in data/team.ts */}
      <section className="bg-brand-50 py-16">
        <div className="container-page">
          <SectionTitle label="The people behind KAF" title="Meet our team" />
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}