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
            <span className="text-slate-500">{item.value}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              aria-label={`${item.label} demand level`}
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-brand-coral"
              style={{ width: `${(item.value / maxValue) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
