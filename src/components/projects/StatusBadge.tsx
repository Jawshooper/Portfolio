const statusConfig = {
  live: { label: "Live", className: "bg-success/10 text-success" },
  "in-dev": { label: "In Development", className: "bg-warning/10 text-warning" },
  "open-source": { label: "Open Source", className: "bg-accent/10 text-accent" },
} as const;

export function StatusBadge({ status }: { status: keyof typeof statusConfig }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}
