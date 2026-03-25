import { cn, getStatusTone } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize tracking-wide",
        getStatusTone(status),
      )}
    >
      {status.replace("_", " ")}
    </span>
  );
}
