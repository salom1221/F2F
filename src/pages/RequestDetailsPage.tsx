import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ConfirmModal } from "@/components/feedback/ConfirmModal";
import { StatusBadge } from "@/components/feedback/StatusBadge";
import { Button } from "@/components/forms/Button";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { useRequestStore } from "@/store/requestStore";

export function RequestDetailsPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const requests = useRequestStore((state) => state.requests);
  const acceptRequest = useRequestStore((state) => state.acceptRequest);
  const declineRequest = useRequestStore((state) => state.declineRequest);
  const [modalAction, setModalAction] = useState<"accept" | "decline" | null>(null);

  const request = useMemo(() => requests.find((entry) => entry.id === id), [id, requests]);

  if (!request) {
    return (
      <DashboardLayout>
        <div className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-soft">
          <p className="text-slate-600">Request not found.</p>
        </div>
      </DashboardLayout>
    );
  }

  async function handleConfirm() {
    if (!request) {
      return;
    }
    if (modalAction === "accept") {
      await acceptRequest(request.id);
    }
    if (modalAction === "decline") {
      await declineRequest(request.id);
    }
    setModalAction(null);
    navigate("/dashboard");
  }

  return (
    <DashboardLayout>
      <article className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Request details</p>
            <h1 className="mt-3 text-3xl font-bold text-brand-ink">{request.medicineName}</h1>
            <p className="mt-3 text-slate-600">Review stock availability and decide whether to fulfill this pharmacy request.</p>
          </div>
          <StatusBadge status={request.status} />
        </div>

        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Origin pharmacy</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">{request.originPharmacy}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Destination pharmacy</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">{request.destinationPharmacy}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Quantity</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">
              {request.quantity} {request.unit}
            </dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Charge</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">{formatCurrency(request.price)}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Requested at</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">{formatDateTime(request.requestedAt)}</dd>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <dt className="text-sm text-slate-500">Delivery distance</dt>
            <dd className="mt-2 text-lg font-semibold text-brand-ink">{request.distanceKm} km</dd>
          </div>
        </dl>

        {request.note ? (
          <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-800">Order note</h2>
            <p className="mt-2 text-sm text-amber-900">{request.note}</p>
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button onClick={() => setModalAction("accept")}>Accept request</Button>
          <Button onClick={() => setModalAction("decline")} variant="danger">
            Decline request
          </Button>
        </div>
      </article>

      <ConfirmModal
        open={modalAction !== null}
        title={modalAction === "accept" ? "Accept this request?" : "Decline this request?"}
        description="This is a frontend placeholder flow. Replace the store action with your live backend mutation."
        confirmLabel={modalAction === "accept" ? "Confirm accept" : "Confirm decline"}
        onCancel={() => setModalAction(null)}
        onConfirm={() => void handleConfirm()}
      />
    </DashboardLayout>
  );
}
