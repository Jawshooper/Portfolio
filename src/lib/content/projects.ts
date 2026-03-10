import { ProjectMeta } from "@/types";

// Static project data — replaces MDX frontmatter for now
// MDX content will be loaded separately for project detail pages
const projects: ProjectMeta[] = [
  {
    slug: "of-the-people",
    title: "Of The People",
    tagline: "Civic information app making local government accessible",
    status: "live",
    category: "web",
    stack: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "Tailwind CSS", "Sentry", "Vercel"],
    loc: 17942,
    links: {
      github: "https://github.com/Jawshooper/Of-The-People",
      live: "#",
    },
    estimate: {
      traditional: 237000,
      aiAssisted: 70000,
      timeline: { traditional: "3-5 months", aiAssisted: "2-4 months" },
      teamSize: { traditional: 2.5, aiAssisted: 1 },
    },
    featured: true,
    order: 1,
    date: "2026-01",
  },
  {
    slug: "mindmanager-mcp",
    title: "MindManager MCP",
    tagline: "MCP server enabling AI control of MindManager mind maps",
    status: "open-source",
    category: "ai-mcp",
    stack: ["TypeScript", "MCP SDK", "MindManager API", "Node.js"],
    loc: 8500,
    links: {
      github: "https://github.com/Jawshooper/mindmanager-mcp",
    },
    estimate: {
      traditional: 120000,
      aiAssisted: 38000,
      timeline: { traditional: "2-3 months", aiAssisted: "1-2 months" },
      teamSize: { traditional: 2, aiAssisted: 1 },
    },
    featured: true,
    order: 2,
    date: "2026-02",
  },
  {
    slug: "9x48",
    title: "9x48",
    tagline: "Pilot project exploring product-market fit at speed",
    status: "in-dev",
    category: "product",
    stack: ["Next.js 15", "React 19", "Supabase", "Tailwind CSS"],
    loc: 5200,
    links: {
      github: "https://github.com/Jawshooper/9x48",
    },
    estimate: {
      traditional: 85000,
      aiAssisted: 28000,
      timeline: { traditional: "2-3 months", aiAssisted: "1-2 months" },
      teamSize: { traditional: 2, aiAssisted: 1 },
    },
    featured: true,
    order: 3,
    date: "2026-03",
  },
  {
    slug: "power-bi-dashboards",
    title: "Power BI Dashboards",
    tagline: "Business intelligence solutions turning data into decisions",
    status: "live",
    category: "data-bi",
    stack: ["Power BI", "DAX", "Power Query", "Tabular Editor", "SQL Server"],
    loc: 12000,
    links: {},
    estimate: {
      traditional: 160000,
      aiAssisted: 52000,
      timeline: { traditional: "3-4 months", aiAssisted: "1-2 months" },
      teamSize: { traditional: 2, aiAssisted: 1 },
    },
    featured: true,
    order: 4,
    date: "2025-12",
  },
  {
    slug: "mindmap-db",
    title: "MindMap_DB",
    tagline: "Database-backed mind mapping with structured data persistence",
    status: "open-source",
    category: "ai-mcp",
    stack: ["Python", "SQLAlchemy", "SQL", "REST API"],
    loc: 4800,
    links: {
      github: "https://github.com/Jawshooper/MindMap_DB",
    },
    estimate: {
      traditional: 72000,
      aiAssisted: 24000,
      timeline: { traditional: "2-3 months", aiAssisted: "1 month" },
      teamSize: { traditional: 2, aiAssisted: 1 },
    },
    featured: false,
    order: 5,
    date: "2025-11",
  },
];

export function getAllProjects(): ProjectMeta[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectMeta[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
