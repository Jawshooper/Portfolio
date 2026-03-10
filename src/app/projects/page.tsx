import { Metadata } from "next";
import { FilterableProjectGrid } from "@/components/projects/ProjectFilters";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Josh's portfolio of web apps, AI tools, and data solutions.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm font-mono text-accent mb-1">Portfolio</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Projects
        </h1>
        <p className="text-muted max-w-2xl">
          From civic tech to business intelligence — each project includes a
          transparent cost comparison showing the AI advantage.
        </p>
      </div>

      <FilterableProjectGrid />
    </div>
  );
}
