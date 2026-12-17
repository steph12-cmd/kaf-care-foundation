import type { Project } from "@/data/projects";

// One card for a project.
export default function ProjectCard({ project }: { project: Project }) {
  const isOngoing = project.status === "Ongoing";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span
          className={
            "rounded-full px-3 py-1 font-semibold " +
            (isOngoing ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-600")
          }
        >
          {project.status}
        </span>
        <span className="text-gray-500">{project.years}</span>
      </div>
      <h3 className="font-semibold text-brand-900">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{project.text}</p>
      <p className="mt-3 text-xs text-gray-500">
        <span className="font-semibold">Support:</span> {project.support}
      </p>
    </div>
  );
}
