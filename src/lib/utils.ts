export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function getStatusTone(status: string) {
  const map: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800",
    accepted: "bg-teal-100 text-teal-800",
    declined: "bg-rose-100 text-rose-800",
    in_transit: "bg-sky-100 text-sky-800",
    delivered: "bg-emerald-100 text-emerald-800",
    verified: "bg-emerald-100 text-emerald-800",
    pending_review: "bg-amber-100 text-amber-800",
    pending: "bg-amber-100 text-amber-800",
    needs_review: "bg-rose-100 text-rose-800",
  };

  return map[status] ?? "bg-slate-100 text-slate-700";
}
