import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Josh's story — entrepreneur, AI-augmented developer, and founder of TorchLight AE.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-12">
        <p className="text-sm font-mono text-accent mb-1">About</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          Builder, Founder, Product Thinker
        </h1>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4">The Short Version</h2>
          <p className="text-muted leading-relaxed">
            I build products that solve real problems. Not tech demos, not exercises in
            architectural purity — working software that people actually use. I leverage
            AI tooling to ship at 3x the efficiency of traditional teams, which means I
            can take a project from idea to production as a solo developer in the time it
            takes most teams to finish sprint planning.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">My Approach</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-accent mb-2">AI-Augmented Development</h3>
              <p className="text-sm text-muted leading-relaxed">
                Claude Code, GitHub Copilot, and custom MCP servers aren&apos;t just productivity
                tools — they&apos;re force multipliers that let one person do the work of three.
              </p>
            </div>
            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-accent mb-2">Product Thinking</h3>
              <p className="text-sm text-muted leading-relaxed">
                Every project starts with a problem, not a tech stack. I scope MVPs tight,
                validate fast, and iterate based on real usage.
              </p>
            </div>
            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-accent mb-2">Full-Stack Ownership</h3>
              <p className="text-sm text-muted leading-relaxed">
                From database schema to deployment pipeline, from UX to monitoring. No handoffs,
                no communication overhead, no dropped context.
              </p>
            </div>
            <div className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-accent mb-2">Transparent Costs</h3>
              <p className="text-sm text-muted leading-relaxed">
                Every project in my portfolio includes a cost comparison. Traditional team vs
                AI-assisted. The numbers speak for themselves.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">TorchLight AE</h2>
          <div className="rounded-xl border border-accent/20 bg-accent/5 p-6">
            <p className="text-muted leading-relaxed mb-3">
              TorchLight AE is my venture — a consultancy and product studio focused on
              AI-augmented development. The thesis: a senior developer with the right AI
              tools can deliver what used to require a full team, at a fraction of the cost.
            </p>
            <p className="text-muted leading-relaxed">
              The portfolio you&apos;re looking at is both proof of concept and showcase. Every
              project was built this way.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {[
              "TypeScript", "Next.js", "React", "Tailwind CSS", "Prisma",
              "PostgreSQL", "Supabase", "Power BI", "DAX", "Python",
              "Node.js", "MCP SDK", "Claude Code", "Vercel", "GitHub Actions",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-surface-elevated px-3 py-1.5 text-sm font-mono text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
