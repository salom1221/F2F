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
    pending: "bg-lime-100 text-lime-800",
    accepted: "bg-emerald-100 text-emerald-800",
    declined: "bg-red-100 text-red-700",
    in_transit: "bg-green-100 text-green-800",
    delivered: "bg-emerald-200 text-emerald-900",
    verified: "bg-emerald-100 text-emerald-800",
    pending_review: "bg-lime-100 text-lime-800",
    needs_review: "bg-red-100 text-red-700",
    awaiting_pickup: "bg-lime-100 text-lime-800",
    picked_up: "bg-green-100 text-green-800",
    en_route: "bg-green-200 text-green-900",
    arrived: "bg-emerald-200 text-emerald-900",
  };

  return map[status] ?? "bg-slate-100 text-slate-700";
}
