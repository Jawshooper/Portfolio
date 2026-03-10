import Link from "next/link";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/lib/content/projects";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 dark:from-accent/10 dark:to-accent/5" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-accent mb-4 tracking-wider uppercase">
              Builder &middot; Founder &middot; Product Thinker
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              I build products that{" "}
              <span className="text-accent">solve real problems</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted leading-relaxed max-w-2xl">
              Entrepreneur and AI-augmented developer shipping at 3x efficiency.
              From civic tech to business intelligence, I turn ideas into working
              software — fast.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center rounded-lg bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
              >
                View Projects
              </Link>
              <Link
                href="/calculator"
                className="inline-flex h-11 items-center rounded-lg border border-border px-6 text-sm font-medium transition-colors hover:bg-surface-elevated"
              >
                Cost Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Entry Points */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Link
              href="/about"
              className="group rounded-xl border border-border p-6 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/5"
            >
              <p className="text-sm font-mono text-accent mb-2">Hiring?</p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                Team Augmentation
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                One senior developer with AI tooling replaces a 3-person team.
                See the numbers.
              </p>
            </Link>
            <Link
              href="/calculator"
              className="group rounded-xl border border-border p-6 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/5"
            >
              <p className="text-sm font-mono text-accent mb-2">
                Need something built?
              </p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                Cost Calculator
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Get an instant estimate comparing traditional team costs vs
                AI-assisted development.
              </p>
            </Link>
            <Link
              href="/projects"
              className="group rounded-xl border border-border p-6 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/5"
            >
              <p className="text-sm font-mono text-accent mb-2">
                Want to collaborate?
              </p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                Open Source
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Explore projects, see the code, and find opportunities to work
                together.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-mono text-accent mb-1">Featured Work</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm text-muted hover:text-accent transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Cost Savings Banner */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <p className="text-sm font-mono text-accent mb-4">The AI Advantage</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            3.4x cost reduction, on average
          </h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">
            Across my portfolio, AI-augmented development delivers the same
            quality at a fraction of the cost and timeline. Every project
            includes a transparent cost comparison.
          </p>
          <Link
            href="/calculator"
            className="inline-flex h-11 items-center rounded-lg bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
          >
            Try the Calculator
          </Link>
        </div>
      </section>
    </>
  );
}
