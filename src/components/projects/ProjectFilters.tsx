"use client";

import { useState } from "react";

const categories = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "ai-mcp", label: "AI & MCP" },
  { value: "data-bi", label: "Data & BI" },
  { value: "product", label: "Product" },
];

export function ProjectFilters() {
  const [active, setActive] = useState("all");

  return (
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
  );
}
