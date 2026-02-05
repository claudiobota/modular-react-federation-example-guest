interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function MetricsCard({ title, value, subtitle }: MetricsCardProps) {
  return (
    <div className="bg-white border border-border p-5">
      <p className="text-xs font-medium text-muted uppercase tracking-wide">{title}</p>
      <p className="mt-1.5 text-2xl font-semibold text-primary">{value}</p>
      {subtitle && (
        <p className="mt-1 text-xs text-muted">{subtitle}</p>
      )}
    </div>
  );
}
