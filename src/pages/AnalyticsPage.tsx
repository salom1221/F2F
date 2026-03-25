import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { BarTrendChart } from "@/components/charts/BarTrendChart";
import { StatCard } from "@/components/cards/StatCard";
import { LoadingState } from "@/components/feedback/LoadingState";
import { useEffect } from "react";
import { useNotificationStore } from "@/store/notificationStore";

export function AnalyticsPage() {
  const analytics = useNotificationStore((state) => state.analytics);
  const fetchAnalytics = useNotificationStore((state) => state.fetchAnalytics);

  useEffect(() => {
    void fetchAnalytics();
  }, [fetchAnalytics]);

  return (
    <DashboardLayout>
      {!analytics ? (
        <LoadingState label="Loading analytics..." />
      ) : (
        <div className="space-y-6">
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Fulfillment rate" value={`${analytics.weeklyFulfillmentRate}%`} hint="Completed pharmacy requests this week." />
            <StatCard label="Outgoing requests" value={`${analytics.outgoingRequests}`} hint="Requests sent to nearby pharmacies." />
            <StatCard label="Incoming requests" value={`${analytics.incomingRequests}`} hint="Requests received from partner pharmacies." />
            <StatCard label="Stock risks" value={`${analytics.stockRiskItems}`} hint="Items likely to hit reorder threshold soon." />
          </section>

          <section className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
            <h1 className="text-3xl font-bold text-brand-ink">Demand patterns and stock trends</h1>
            <p className="mt-3 text-sm text-brand-muted">
              Replace the mock analytics source with your reporting endpoint or warehouse query for production reporting.
            </p>
            <div className="mt-8">
              <BarTrendChart data={analytics.topDemandMedicines} />
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
