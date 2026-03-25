export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-emerald-200 bg-white/80 px-6 py-10 text-center text-sm text-brand-muted">
      {label}
    </div>
  );
}
