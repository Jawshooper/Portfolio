"use client";

import { useState } from "react";
import { getAllProjects } from "@/lib/content/projects";
import { ProjectMeta } from "@/types";

export function ProjectExplorer() {
  const projects = getAllProjects();
  const [selected, setSelected] = useState<ProjectMeta>(projects[0]);

  const savings = Math.round(
    ((selected.estimate.traditional - selected.estimate.aiAssisted) /
      selected.estimate.traditional) *
      100
  );
  const ratio = (selected.estimate.traditional / selected.estimate.aiAssisted).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Project selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {projects.map((p) => (
          <button
            key={p.slug}
            onClick={() => setSelected(p)}
            className={`rounded-lg border p-3 text-left text-sm transition-all ${
              selected.slug === p.slug
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            }`}
          >
            <p className="font-medium truncate">{p.title}</p>
            <p className="text-xs text-muted mt-1">{p.loc.toLocaleString()} LOC</p>
          </button>
        ))}
      </div>

      {/* Comparison */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="bg-surface-elevated px-6 py-4 border-b border-border">
          <h3 className="font-semibold">{selected.title}</h3>
          <p className="text-sm text-muted">{selected.tagline}</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div className="rounded-lg border border-border p-5">
              <p className="text-xs text-muted font-mono uppercase mb-3">
                Traditional Team
              </p>
              <p className="text-3xl font-bold mb-2">
                ${(selected.estimate.traditional / 1000).toFixed(0)}K
              </p>
              <p className="text-sm text-muted">
                {selected.estimate.timeline.traditional}
              </p>
              <p className="text-sm text-muted">
                {selected.estimate.teamSize.traditional} people
              </p>
            </div>
            <div className="rounded-lg border border-accent/30 bg-accent/5 p-5">
              <p className="text-xs text-accent font-mono uppercase mb-3">
                AI-Assisted
              </p>
              <p className="text-3xl font-bold text-accent mb-2">
                ${(selected.estimate.aiAssisted / 1000).toFixed(0)}K
              </p>
              <p className="text-sm text-muted">
                {selected.estimate.timeline.aiAssisted}
              </p>
              <p className="text-sm text-muted">
                {selected.estimate.teamSize.aiAssisted} person
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-12 pt-4 border-t border-border text-center">
            <div>
              <p className="text-3xl font-bold text-success">{savings}%</p>
              <p className="text-xs text-muted mt-1">Cost Savings</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">{ratio}x</p>
              <p className="text-xs text-muted mt-1">Cost Multiplier</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
