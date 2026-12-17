import { projects } from "@/data/projects";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Projects and Impact | KAF Care Foundation" };

export default function ProjectsPage() {
  // Split the list into two groups
  const ongoing = projects.filter((p) => p.status === "Ongoing");
  const completed = projects.filter((p) => p.status === "Completed");

  return (
    <>
      <PageBanner
        title="Projects and impact"
        subtitle="Over twenty years of work with children, youth, women and communities."
      />

      <section className="container-page py-16">
        <SectionTitle label="Happening now" title="Ongoing projects" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ongoing.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="container-page">
          <SectionTitle label="Our track record" title="Completed projects" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
