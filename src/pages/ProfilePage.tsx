import { useMemo, useState } from "react";
import { Button } from "@/components/forms/Button";
import { Input } from "@/components/forms/Input";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/feedback/StatusBadge";
import { useNotificationStore } from "@/store/notificationStore";

export function ProfilePage() {
  const profile = useNotificationStore((state) => state.profile);
  const initialForm = useMemo(
    () => ({
      name: profile?.name ?? "",
      city: profile?.city ?? "",
      address: profile?.address ?? "",
      phone: profile?.phone ?? "",
      email: profile?.email ?? "",
      licenseNumber: profile?.licenseNumber ?? "",
    }),
    [profile],
  );
  const [form, setForm] = useState(initialForm);

  return (
    <DashboardLayout>
      <section className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-forest">Pharmacy profile</p>
            <h1 className="mt-3 text-3xl font-bold text-brand-ink">{profile?.name ?? "Pharmacy profile"}</h1>
          </div>
          <StatusBadge status={profile?.verificationStatus ?? "pending"} />
        </div>

        <form className="mt-8 grid gap-4 md:grid-cols-2">
          <Input label="Pharmacy name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
          <Input label="City" value={form.city} onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))} />
          <Input label="Address" value={form.address} onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))} />
          <Input label="Contact phone" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} />
          <Input label="Email" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
          <Input label="License number" value={form.licenseNumber} onChange={(event) => setForm((current) => ({ ...current, licenseNumber: event.target.value }))} />
          <div className="md:col-span-2">
            <Button type="button">Save profile changes</Button>
          </div>
        </form>

        <div className="mt-8 rounded-3xl bg-brand-surface p-5">
          <h2 className="text-lg font-semibold text-brand-ink">Verification and delivery</h2>
          <p className="mt-2 text-sm text-brand-muted">Assigned delivery partner: {profile?.deliveryPartner ?? "Not assigned yet"}</p>
          <p className="mt-2 text-sm text-brand-muted">
            Backend placeholder: connect save actions to `PATCH /pharmacies/me` and verification uploads to your compliance flow.
          </p>
        </div>
      </section>
    </DashboardLayout>
  );
}
