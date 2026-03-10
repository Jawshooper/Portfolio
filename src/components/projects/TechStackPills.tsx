export function TechStackPills({
  stack,
  limit,
}: {
  stack: string[];
  limit?: number;
}) {
  const visible = limit ? stack.slice(0, limit) : stack;
  const remaining = limit ? stack.length - limit : 0;

  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center rounded-md bg-surface-elevated px-2 py-0.5 text-xs font-mono text-muted"
        >
          {tech}
        </span>
      ))}
      {remaining > 0 && (
        <span className="inline-flex items-center rounded-md bg-surface-elevated px-2 py-0.5 text-xs font-mono text-muted">
          +{remaining}
        </span>
      )}
    </div>
  );
}
