import Link from "next/link";
import { ProjectMeta } from "@/types";
import { TechStackPills } from "./TechStackPills";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  const savings = Math.round(
    ((project.estimate.traditional - project.estimate.aiAssisted) /
      project.estimate.traditional) *
      100
  );

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="flex items-start justify-between mb-3">
        <StatusBadge status={project.status} />
        <span className="text-xs font-mono text-success">{savings}% savings</span>
      </div>

      <h3 className="text-lg font-semibold mb-1 group-hover:text-accent transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-muted mb-4 leading-relaxed flex-1">
        {project.tagline}
      </p>

      <TechStackPills stack={project.stack} limit={4} />

      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
        <span>{project.loc.toLocaleString()} LOC</span>
        <span className="font-mono">
          ${(project.estimate.traditional / 1000).toFixed(0)}K →{" "}
          <span className="text-accent">${(project.estimate.aiAssisted / 1000).toFixed(0)}K</span>
        </span>
      </div>
    </Link>
  );
}
