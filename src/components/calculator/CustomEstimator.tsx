"use client";

import { useState } from "react";
import { calculateEstimate } from "@/lib/calculator/estimate";
import { CostEstimate } from "@/types";
import { EstimateResult } from "./EstimateResult";

type ProjectType = "web-app" | "api-service" | "data-bi" | "ai-tool" | "full-stack";
type TestCoverage = "none" | "basic" | "comprehensive";

export function CustomEstimator() {
  const [projectType, setProjectType] = useState<ProjectType>("web-app");
  const [loc, setLoc] = useState(10000);
  const [integrations, setIntegrations] = useState(2);
  const [hasCICD, setHasCICD] = useState(true);
  const [hasAuth, setHasAuth] = useState(true);
  const [hasDB, setHasDB] = useState(true);
  const [testCoverage, setTestCoverage] = useState<TestCoverage>("basic");
  const [result, setResult] = useState<CostEstimate | null>(null);

  const handleEstimate = () => {
    const estimate = calculateEstimate({
      projectType,
      loc,
      integrations,
      hasCICD,
      hasAuth,
      hasDB,
      testCoverage,
    });
    setResult(estimate);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Project Type */}
        <div>
          <label className="block text-sm font-medium mb-2">Project Type</label>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectType)}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:border-accent focus:outline-none"
          >
            <option value="web-app">Web Application</option>
            <option value="api-service">API / Service</option>
            <option value="data-bi">Data & BI</option>
            <option value="ai-tool">AI / MCP Tool</option>
            <option value="full-stack">Full-Stack Platform</option>
          </select>
        </div>

        {/* LOC */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Estimated Lines of Code
          </label>
          <input
            type="number"
            value={loc}
            onChange={(e) => setLoc(Number(e.target.value))}
            min={1000}
            max={200000}
            step={1000}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <p className="text-xs text-muted mt-1">
            {loc < 5000
              ? "Small project"
              : loc < 15000
              ? "Medium project"
              : loc < 50000
              ? "Large project"
              : "Enterprise scale"}
          </p>
        </div>

        {/* Integrations */}
        <div>
          <label className="block text-sm font-medium mb-2">
            External Integrations ({integrations})
          </label>
          <input
            type="range"
            value={integrations}
            onChange={(e) => setIntegrations(Number(e.target.value))}
            min={0}
            max={10}
            className="w-full accent-accent"
          />
        </div>

        {/* Test Coverage */}
        <div>
          <label className="block text-sm font-medium mb-2">Test Coverage</label>
          <select
            value={testCoverage}
            onChange={(e) => setTestCoverage(e.target.value as TestCoverage)}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm focus:border-accent focus:outline-none"
          >
            <option value="none">None</option>
            <option value="basic">Basic (unit tests)</option>
            <option value="comprehensive">Comprehensive (unit + integration + e2e)</option>
          </select>
        </div>
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-4">
        {[
          { label: "CI/CD Pipeline", checked: hasCICD, onChange: setHasCICD },
          { label: "Authentication", checked: hasAuth, onChange: setHasAuth },
          { label: "Database", checked: hasDB, onChange: setHasDB },
        ].map(({ label, checked, onChange }) => (
          <label key={label} className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => onChange(e.target.checked)}
              className="rounded border-border accent-accent"
            />
            {label}
          </label>
        ))}
      </div>

      <button
        onClick={handleEstimate}
        className="w-full sm:w-auto rounded-lg bg-accent px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
      >
        Calculate Estimate
      </button>

      {result && <EstimateResult estimate={result} />}
    </div>
  );
}
