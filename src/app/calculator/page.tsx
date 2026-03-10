import { Metadata } from "next";
import { CalculatorTabs } from "@/components/calculator/CalculatorTabs";

export const metadata: Metadata = {
  title: "Cost Calculator",
  description:
    "Compare traditional team costs vs AI-assisted development. Get instant estimates for your project.",
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="text-sm font-mono text-accent mb-1">Cost Estimator</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Project Cost Calculator
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          See the real cost difference between traditional team development and
          AI-augmented solo development. Estimates based on industry rates and
          proven delivery.
        </p>
      </div>

      <CalculatorTabs />
    </div>
  );
}
