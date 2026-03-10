import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSlugs } from "@/lib/content/projects";
import { formatCategory } from "@/lib/utils";
import { TechStackPills } from "@/components/projects/TechStackPills";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { CostComparisonCard } from "@/components/projects/CostComparisonCard";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = getProjectBySlug(slug);
    if (!project) return { title: "Not Found" };
    return {
      title: project.title,
      description: project.tagline,
    };
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      {/* Hero */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <StatusBadge status={project.status} />
          <span className="text-xs text-muted font-mono">{project.date}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {project.title}
        </h1>
        <p className="text-lg text-muted leading-relaxed">{project.tagline}</p>

        <div className="flex flex-wrap gap-3 mt-6">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-lg border border-border px-4 text-sm transition-colors hover:bg-surface-elevated"
            >
              GitHub ↗
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-lg bg-accent px-4 text-sm text-white transition-colors hover:bg-accent-dark"
            >
              Live Site ↗
            </a>
          )}
        </div>
      </div>

      {/* At a Glance */}
      <section className="mb-12 rounded-xl border border-border p-6">
        <h2 className="text-sm font-mono text-accent mb-4 uppercase tracking-wider">
          At a Glance
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-xs text-muted mb-1">Lines of Code</p>
            <p className="text-lg font-semibold">{project.loc.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Team Size</p>
            <p className="text-lg font-semibold">{project.estimate.teamSize.aiAssisted} person</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Timeline</p>
            <p className="text-lg font-semibold">{project.estimate.timeline.aiAssisted}</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Category</p>
            <p className="text-lg font-semibold">
              {formatCategory(project.category)}
            </p>
          </div>
        </div>
        <TechStackPills stack={project.stack} />
      </section>

      {/* Placeholder: The Problem */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">The Problem</h2>
        <div className="text-muted leading-relaxed space-y-3">
          <p>
            Content coming soon — this section will describe the gap this project
            fills and why it matters.
          </p>
        </div>
      </section>

      {/* Placeholder: The Approach */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">The Approach</h2>
        <div className="text-muted leading-relaxed space-y-3">
          <p>
            Content coming soon — architecture decisions, key technical choices,
            and how AI was leveraged during development.
          </p>
        </div>
      </section>

      {/* Cost Comparison */}
      <CostComparisonCard project={project} />

      {/* Back link */}
      <div className="mt-12 pt-8 border-t border-border">
        <Link
          href="/projects"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          ← All Projects
        </Link>
      </div>
    </div>
  );
}
