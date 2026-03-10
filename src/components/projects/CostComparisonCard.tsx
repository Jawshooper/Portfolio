import { ProjectMeta } from "@/types";

export function CostComparisonCard({ project }: { project: ProjectMeta }) {
  const { estimate } = project;
  const savings = Math.round(
    ((estimate.traditional - estimate.aiAssisted) / estimate.traditional) * 100
  );
  const costRatio = (estimate.traditional / estimate.aiAssisted).toFixed(1);

  return (
    <section className="rounded-xl border border-border overflow-hidden">
      <div className="bg-surface-elevated px-6 py-4 border-b border-border">
        <h2 className="text-sm font-mono text-accent uppercase tracking-wider">
          Cost Comparison
        </h2>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Traditional */}
          <div className="rounded-lg border border-border p-5">
            <p className="text-xs text-muted font-mono uppercase mb-3">
              Traditional Team
            </p>
            <p className="text-2xl font-bold mb-1">
              ${(estimate.traditional / 1000).toFixed(0)}K
            </p>
            <p className="text-sm text-muted">{estimate.timeline.traditional}</p>
            <p className="text-sm text-muted">
              {estimate.teamSize.traditional} people
            </p>
          </div>

          {/* AI-Assisted */}
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-5">
            <p className="text-xs text-accent font-mono uppercase mb-3">
              AI-Assisted
            </p>
            <p className="text-2xl font-bold text-accent mb-1">
              ${(estimate.aiAssisted / 1000).toFixed(0)}K
            </p>
            <p className="text-sm text-muted">{estimate.timeline.aiAssisted}</p>
            <p className="text-sm text-muted">
              {estimate.teamSize.aiAssisted} person
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border flex items-center justify-center gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-success">{savings}%</p>
            <p className="text-xs text-muted">Cost Savings</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-accent">{costRatio}x</p>
            <p className="text-xs text-muted">Cost Ratio</p>
          </div>
        </div>
      </div>
    </section>
  );
}
