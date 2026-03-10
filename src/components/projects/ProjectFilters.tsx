"use client";

import { useState } from "react";
import { getAllProjects } from "@/lib/content/projects";
import { ProjectCard } from "./ProjectCard";

const categories = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "ai-mcp", label: "AI & MCP" },
  { value: "data-bi", label: "Data & BI" },
  { value: "product", label: "Product" },
];

export function FilterableProjectGrid() {
  const [active, setActive] = useState("all");
  const projects = getAllProjects();
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActive(cat.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              active === cat.value
                ? "bg-accent text-white"
                : "bg-surface-elevated text-muted hover:text-foreground"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
