import { CalendarClock, TriangleAlert } from "lucide-react";
import { Button } from "@/components/forms/Button";
import { formatDateTime } from "@/lib/utils";
import type { InventoryItem } from "@/types/models";

interface InventoryCardProps {
  item: InventoryItem;
  onDelete?: (itemId: string) => void;
}

export function InventoryCard({ item, onDelete }: InventoryCardProps) {
  const lowStock = item.quantity <= item.reorderThreshold;

  return (
    <article className="rounded-[28px] border border-emerald-100 bg-white/90 p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-brand-ink">{item.medicineName}</h3>
            {lowStock ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2.5 py-1 text-xs font-semibold text-lime-800">
                <TriangleAlert className="h-3.5 w-3.5" />
                Low stock
              </span>
            ) : null}
          </div>
          <p className="mt-2 text-sm text-brand-muted">
            {item.category} • SKU {item.sku}
          </p>
          <p className="mt-3 text-sm text-brand-muted">
            {item.quantity} {item.unit} on hand • reorder at {item.reorderThreshold}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-brand-muted">
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="h-3.5 w-3.5" />
              Expires {item.expiryDate}
            </span>
            <span>Updated {formatDateTime(item.lastUpdated)}</span>
          </div>
        </div>
        {onDelete ? (
          <Button onClick={() => onDelete(item.id)} variant="ghost">
            Delete
          </Button>
        ) : null}
      </div>
    </article>
  );
}
