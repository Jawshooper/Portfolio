export interface ProjectMeta {
  slug: string;
  title: string;
  tagline: string;
  status: "live" | "in-dev" | "open-source";
  category: "web" | "ai-mcp" | "data-bi" | "product";
  stack: string[];
  loc: number;
  links: {
    github?: string;
    live?: string;
    demo?: string;
  };
  estimate: {
    traditional: number;
    aiAssisted: number;
    timeline: { traditional: string; aiAssisted: string };
    teamSize: { traditional: number; aiAssisted: number };
  };
  heroImage?: string;
  screenshots?: string[];
  featured: boolean;
  order: number;
  date: string;
}

export interface BuildLogEntry {
  project: string;
  date: string;
  message: string;
  sha: string;
  author: string;
  additions: number;
  deletions: number;
}

export interface CostEstimate {
  projectType: string;
  loc: number;
  complexityMultiplier: number;
  traditional: {
    personMonths: number;
    teamSize: number;
    totalCost: number;
    timeline: string;
    hourlyRate: number;
  };
  aiAssisted: {
    personMonths: number;
    teamSize: number;
    totalCost: number;
    timeline: string;
    hourlyRate: number;
  };
  savings: {
    cost: number;
    costPercent: number;
    timePercent: number;
  };
}
