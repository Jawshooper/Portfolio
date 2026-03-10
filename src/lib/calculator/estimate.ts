import { CostEstimate } from "@/types";

interface EstimateInput {
  projectType: "web-app" | "api-service" | "data-bi" | "ai-tool" | "full-stack";
  loc: number;
  integrations: number;
  hasCICD: boolean;
  hasAuth: boolean;
  hasDB: boolean;
  testCoverage: "none" | "basic" | "comprehensive";
}

// LOC → person-months (tiered ranges from Of-The-People reference)
function locToPersonMonths(loc: number): number {
  if (loc <= 5000) return 2;
  if (loc <= 15000) return 4;
  if (loc <= 50000) return 6 + ((loc - 15000) / 35000) * 6; // 6-12 range
  return 12 + ((loc - 50000) / 50000) * 6; // 12+ for large projects
}

function complexityMultiplier(input: EstimateInput): number {
  let base = 1.0;
  base += input.integrations * 0.06;
  if (input.hasCICD) base += 0.08;
  if (input.hasAuth) base += 0.1;
  if (input.hasDB) base += 0.05;
  if (input.testCoverage === "basic") base += 0.05;
  if (input.testCoverage === "comprehensive") base += 0.15;
  return Math.round(base * 100) / 100;
}

// Team composition by project type
function teamComposition(type: string, personMonths: number) {
  const configs: Record<string, { roles: { role: string; share: number; rate: number }[] }> = {
    "web-app": {
      roles: [
        { role: "Senior Full-Stack Developer", share: 0.6, rate: 145 },
        { role: "Frontend Specialist", share: 0.2, rate: 140 },
        { role: "DevOps / Infra Engineer", share: 0.1, rate: 165 },
        { role: "QA / Test Engineer", share: 0.1, rate: 100 },
      ],
    },
    "api-service": {
      roles: [
        { role: "Senior Backend Developer", share: 0.7, rate: 150 },
        { role: "DevOps Engineer", share: 0.2, rate: 165 },
        { role: "QA Engineer", share: 0.1, rate: 100 },
      ],
    },
    "data-bi": {
      roles: [
        { role: "BI Developer / Analyst", share: 0.6, rate: 135 },
        { role: "Data Engineer", share: 0.3, rate: 155 },
        { role: "QA / UAT", share: 0.1, rate: 100 },
      ],
    },
    "ai-tool": {
      roles: [
        { role: "Senior Developer", share: 0.7, rate: 160 },
        { role: "ML / AI Specialist", share: 0.2, rate: 175 },
        { role: "QA Engineer", share: 0.1, rate: 110 },
      ],
    },
    "full-stack": {
      roles: [
        { role: "Senior Full-Stack Developer", share: 0.5, rate: 145 },
        { role: "Frontend Specialist", share: 0.15, rate: 140 },
        { role: "Backend Specialist", share: 0.15, rate: 150 },
        { role: "DevOps Engineer", share: 0.1, rate: 165 },
        { role: "QA Engineer", share: 0.1, rate: 100 },
      ],
    },
  };

  const config = configs[type] || configs["web-app"];
  const totalHours = personMonths * 160; // 160 hrs/month
  const teamSize = config.roles.reduce((sum, r) => sum + r.share, 0);

  let totalCost = 0;
  for (const role of config.roles) {
    totalCost += role.share * totalHours * role.rate;
  }

  // Overhead for teams >= 3
  if (teamSize >= 3) {
    totalCost *= 1.3;
  }

  return { teamSize, totalCost, totalHours };
}

export function calculateEstimate(input: EstimateInput): CostEstimate {
  const basePersonMonths = locToPersonMonths(input.loc);
  const complexity = complexityMultiplier(input);
  const adjustedPersonMonths = basePersonMonths * complexity;

  // Traditional
  const trad = teamComposition(input.projectType, adjustedPersonMonths);
  const tradMonths = Math.ceil(adjustedPersonMonths / Math.max(trad.teamSize, 1));

  // AI-Assisted: 3x efficiency, solo developer at $175/hr
  const aiPersonMonths = adjustedPersonMonths / 3;
  const aiHours = aiPersonMonths * 160;
  const aiCost = aiHours * 175 + 200 * aiPersonMonths; // + AI tooling costs
  const aiMonths = Math.ceil(aiPersonMonths);

  const savings = trad.totalCost - aiCost;
  const costPercent = Math.round((savings / trad.totalCost) * 100);
  const timePercent = Math.round(
    ((tradMonths - aiMonths) / tradMonths) * 100
  );

  return {
    projectType: input.projectType,
    loc: input.loc,
    complexityMultiplier: complexity,
    traditional: {
      personMonths: Math.round(adjustedPersonMonths * 10) / 10,
      teamSize: Math.round(trad.teamSize * 10) / 10,
      totalCost: Math.round(trad.totalCost),
      timeline: `${tradMonths}-${tradMonths + 2} months`,
      hourlyRate: 145,
    },
    aiAssisted: {
      personMonths: Math.round(aiPersonMonths * 10) / 10,
      teamSize: 1,
      totalCost: Math.round(aiCost),
      timeline: `${aiMonths}-${aiMonths + 1} months`,
      hourlyRate: 175,
    },
    savings: {
      cost: Math.round(savings),
      costPercent,
      timePercent,
    },
  };
}
