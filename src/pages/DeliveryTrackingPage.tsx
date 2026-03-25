import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LoadingState } from "@/components/feedback/LoadingState";
import { StatusBadge } from "@/components/feedback/StatusBadge";
import { formatDateTime } from "@/lib/utils";
import { useNotificationStore } from "@/store/notificationStore";

export function DeliveryTrackingPage() {
  const { id = "" } = useParams();
  const delivery = useNotificationStore((state) => state.delivery);
  const fetchDelivery = useNotificationStore((state) => state.fetchDelivery);
  const loading = useNotificationStore((state) => state.loading);

  useEffect(() => {
    void fetchDelivery(id);
  }, [fetchDelivery, id]);

  return (
    <DashboardLayout>
      {loading || !delivery ? (
        <LoadingState label="Loading delivery tracking..." />
      ) : (
        <div className="space-y-6">
          <section className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-forest">Courier status</p>
                <h1 className="mt-3 text-3xl font-bold text-brand-ink">Delivery for {delivery.requestId}</h1>
                <p className="mt-3 text-brand-muted">
                  Courier: {delivery.courier} • Tracking code: {delivery.trackingCode}
                </p>
              </div>
              <StatusBadge status={delivery.currentStatus} />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-brand-surface p-5">
                <p className="text-sm text-brand-muted">Estimated arrival</p>
                <p className="mt-2 text-2xl font-bold text-brand-ink">{delivery.etaMinutes} min</p>
              </div>
              <div className="rounded-3xl bg-brand-surface p-5">
                <p className="text-sm text-brand-muted">Delivery route</p>
                <p className="mt-2 text-2xl font-bold text-brand-ink">Third-party dispatch</p>
              </div>
              <div className="rounded-3xl bg-brand-surface p-5">
                <p className="text-sm text-brand-muted">Sync mode</p>
                <p className="mt-2 text-2xl font-bold text-brand-ink">Polling enabled</p>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
            <h2 className="text-2xl font-bold text-brand-ink">Timeline</h2>
            <div className="mt-6 space-y-4">
              {delivery.events.map((event) => (
                <article key={event.id} className="rounded-3xl border border-emerald-100 bg-brand-surface p-5">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-brand-ink">{event.label}</h3>
                    <p className="text-sm text-brand-muted">{formatDateTime(event.timestamp)}</p>
                  </div>
                  <p className="mt-2 text-sm text-brand-muted">{event.detail}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
