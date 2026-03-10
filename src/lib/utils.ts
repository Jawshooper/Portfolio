export function costSavings(traditional: number, aiAssisted: number) {
  const saved = traditional - aiAssisted;
  return {
    percent: Math.round((saved / traditional) * 100),
    ratio: (traditional / aiAssisted).toFixed(1),
    saved,
  };
}

const categoryLabels: Record<string, string> = {
  web: "Web",
  "ai-mcp": "AI & MCP",
  "data-bi": "Data & BI",
  product: "Product",
};

export function formatCategory(category: string): string {
  return categoryLabels[category] ?? category;
}
