import { Activity, Bell, Boxes, Route } from "lucide-react";
import { RequestCard } from "@/components/cards/RequestCard";
import { StatCard } from "@/components/cards/StatCard";
import { NotificationList } from "@/components/cards/NotificationList";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/feedback/StatusBadge";
import { useInventoryStore } from "@/store/inventoryStore";
import { useNotificationStore } from "@/store/notificationStore";
import { useRequestStore } from "@/store/requestStore";

export function DashboardPage() {
  const inventory = useInventoryStore((state) => state.items);
  const requests = useRequestStore((state) => state.requests);
  const nearbyPharmacies = useRequestStore((state) => state.nearbyPharmacies);
  const notifications = useNotificationStore((state) => state.notifications);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Inventory items" value={`${inventory.length}`} hint="Medicines currently tracked in your local stock." icon={<Boxes className="h-5 w-5" />} />
          <StatCard label="Open requests" value={`${requests.filter((request) => request.status === "pending").length}`} hint="Pending actions that still need response." icon={<Activity className="h-5 w-5" />} />
          <StatCard label="Active deliveries" value={`${requests.filter((request) => request.status === "in_transit").length}`} hint="Accepted requests currently out for dispatch." icon={<Route className="h-5 w-5" />} />
          <StatCard label="Unread notifications" value={`${notifications.filter((notification) => !notification.read).length}`} hint="Recent acceptance, decline, and courier updates." icon={<Bell className="h-5 w-5" />} />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-brand-ink">Incoming and outgoing requests</h2>
              <p className="text-sm text-brand-muted">Live updates refresh on a polling interval.</p>
            </div>
            {requests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>

          <div className="space-y-6">
            <section className="rounded-[28px] border border-emerald-100 bg-white/90 p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-brand-ink">Nearby pharmacies</h2>
                <StatusBadge status="verified" />
              </div>
              <div className="mt-4 space-y-3">
                {nearbyPharmacies.map((pharmacy) => (
                  <article key={pharmacy.id} className="rounded-2xl bg-brand-surface p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-semibold text-brand-ink">{pharmacy.name}</h3>
                      <span className="text-sm text-brand-muted">{pharmacy.distanceKm} km</span>
                    </div>
                    <p className="mt-2 text-sm text-brand-muted">ETA {pharmacy.etaMinutes} mins via courier.</p>
                    <p className="mt-3 text-sm text-brand-muted">
                      Available: {pharmacy.availableMedicines.join(", ")}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-bold text-brand-ink">Notifications</h2>
              <NotificationList />
            </section>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
