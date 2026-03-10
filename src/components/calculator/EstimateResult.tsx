import { CostEstimate } from "@/types";

export function EstimateResult({ estimate }: { estimate: CostEstimate }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden mt-8">
      <div className="bg-surface-elevated px-6 py-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold">Your Estimate</h3>
        <span className="text-xs font-mono text-muted">
          {estimate.loc.toLocaleString()} LOC &middot; {estimate.complexityMultiplier}x complexity
        </span>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {/* Traditional */}
          <div className="rounded-lg border border-border p-5">
            <p className="text-xs text-muted font-mono uppercase mb-3">
              Traditional Team
            </p>
            <p className="text-3xl font-bold mb-2">
              ${(estimate.traditional.totalCost / 1000).toFixed(0)}K
            </p>
            <div className="space-y-1 text-sm text-muted">
              <p>{estimate.traditional.timeline}</p>
              <p>{estimate.traditional.teamSize} people</p>
              <p>{estimate.traditional.personMonths} person-months</p>
            </div>
          </div>

          {/* AI-Assisted */}
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-5">
            <p className="text-xs text-accent font-mono uppercase mb-3">
              AI-Assisted
            </p>
            <p className="text-3xl font-bold text-accent mb-2">
              ${(estimate.aiAssisted.totalCost / 1000).toFixed(0)}K
            </p>
            <div className="space-y-1 text-sm text-muted">
              <p>{estimate.aiAssisted.timeline}</p>
              <p>{estimate.aiAssisted.teamSize} person</p>
              <p>{estimate.aiAssisted.personMonths} person-months</p>
            </div>
          </div>
        </div>

        {/* Savings summary */}
        <div className="flex items-center justify-center gap-12 pt-4 border-t border-border text-center">
          <div>
            <p className="text-3xl font-bold text-success">
              {estimate.savings.costPercent}%
            </p>
            <p className="text-xs text-muted mt-1">Cost Savings</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">
              ${(estimate.savings.cost / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-muted mt-1">Saved</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-warning">
              {estimate.savings.timePercent}%
            </p>
            <p className="text-xs text-muted mt-1">Faster</p>
          </div>
        </div>
      </div>
    </div>
  );
}
