"use client";

import { useState } from "react";
import { CustomEstimator } from "./CustomEstimator";
import { ProjectExplorer } from "./ProjectExplorer";

export function CalculatorTabs() {
  const [tab, setTab] = useState<"custom" | "explore">("custom");

  return (
    <div>
      <div className="flex rounded-lg border border-border overflow-hidden mb-8">
        <button
          onClick={() => setTab("custom")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            tab === "custom"
              ? "bg-accent text-white"
              : "bg-surface text-muted hover:text-foreground"
          }`}
        >
          Estimate My Project
        </button>
        <button
          onClick={() => setTab("explore")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            tab === "explore"
              ? "bg-accent text-white"
              : "bg-surface text-muted hover:text-foreground"
          }`}
        >
          Explore Josh&apos;s Projects
        </button>
      </div>

      {tab === "custom" ? <CustomEstimator /> : <ProjectExplorer />}
    </div>
  );
}
