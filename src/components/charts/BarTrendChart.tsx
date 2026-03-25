interface BarTrendChartProps {
  data: Array<{ label: string; value: number }>;
}

export function BarTrendChart({ data }: BarTrendChartProps) {
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="space-y-4">
      {data.map((item) => (
        <div key={item.label}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-brand-ink">{item.label}</span>
            <span className="text-brand-muted">{item.value}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-emerald-100/70">
            <div
              aria-label={`${item.label} demand level`}
              className="h-full rounded-full bg-gradient-to-r from-brand-forest to-brand-accent"
              style={{ width: `${(item.value / maxValue) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
