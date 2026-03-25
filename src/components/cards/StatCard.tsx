import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  hint: string;
  icon?: ReactNode;
}

export function StatCard({ label, value, hint, icon }: StatCardProps) {
  return (
    <article className="rounded-[28px] border border-emerald-100 bg-white/90 p-5 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold text-brand-ink">{value}</p>
        </div>
        {icon ? <div className="rounded-2xl bg-brand-leaf/50 p-3 text-brand-forest">{icon}</div> : null}
      </div>
      <p className="mt-4 text-sm text-brand-muted">{hint}</p>
    </article>
  );
}
