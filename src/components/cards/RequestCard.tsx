import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/feedback/StatusBadge";
import { Button } from "@/components/forms/Button";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { MedicineRequest } from "@/types/models";

interface RequestCardProps {
  request: MedicineRequest;
}

export function RequestCard({ request }: RequestCardProps) {
  return (
    <article className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-brand-ink">{request.medicineName}</h3>
            <StatusBadge status={request.status} />
          </div>
          <p className="mt-2 text-sm text-slate-500">
            {request.quantity} {request.unit} • {formatCurrency(request.price)} • {request.distanceKm} km
          </p>
          <p className="mt-3 text-sm text-slate-600">
            <span className="font-medium text-brand-ink">{request.originPharmacy}</span>
            <ArrowRight className="mx-2 inline h-4 w-4" />
            <span className="font-medium text-brand-ink">{request.destinationPharmacy}</span>
          </p>
          <p className="mt-2 text-sm text-slate-500">{formatDateTime(request.requestedAt)}</p>
        </div>
        <div className="flex flex-col gap-3">
          <Link to={`/requests/${request.id}`}>
            <Button fullWidth variant="secondary">
              Review request
            </Button>
          </Link>
          <Link to={`/delivery/${request.id}`}>
            <Button fullWidth>
              <MapPin className="mr-2 h-4 w-4" />
              Track delivery
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
