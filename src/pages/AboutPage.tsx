import { Button } from "@/components/forms/Button";
import { Input } from "@/components/forms/Input";
import { PublicLayout } from "@/components/layout/PublicLayout";

export function AboutPage() {
  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <article className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-forest">About F2F</p>
          <h1 className="mt-4 text-4xl font-bold text-brand-ink">Pharmacy collaboration without the patient-facing clutter</h1>
          <p className="mt-6 text-brand-muted">
            F2F is designed for pharmacy teams who need to source medicines from nearby pharmacies quickly, manage response
            workflows, and keep courier handoffs visible in real time. The interface is optimized around operational staff,
            inventory managers, and pharmacy admins.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-brand-surface p-5">
              <h2 className="text-lg font-semibold text-brand-ink">Request matching</h2>
              <p className="mt-2 text-sm text-brand-muted">Structured medicine requests sent to nearby pharmacies.</p>
            </div>
            <div className="rounded-3xl bg-brand-surface p-5">
              <h2 className="text-lg font-semibold text-brand-ink">Inventory sharing</h2>
              <p className="mt-2 text-sm text-brand-muted">Fast visibility into medicine availability and stock pressure.</p>
            </div>
            <div className="rounded-3xl bg-brand-surface p-5">
              <h2 className="text-lg font-semibold text-brand-ink">Delivery tracking</h2>
              <p className="mt-2 text-sm text-brand-muted">Courier progress surfaced from pickup to dropoff.</p>
            </div>
          </div>
        </article>

        <aside className="rounded-[32px] border border-emerald-200 bg-brand-forest p-8 text-white shadow-soft">
          <h2 className="text-3xl font-bold">Contact F2F</h2>
          <p className="mt-3 text-sm text-emerald-50/85">Use this form as a frontend placeholder for onboarding, support, or partnership requests.</p>
          <form className="mt-8 space-y-4">
            <Input className="bg-white" label="Name" placeholder="Pharmacy manager name" />
            <Input className="bg-white" label="Email" type="email" placeholder="team@pharmacy.com" />
            <Input className="bg-white" label="Subject" placeholder="Integration support" />
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-100">
              <span>Message</span>
              <textarea
                className="min-h-32 rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:border-brand-forest focus:ring-4 focus:ring-emerald-100"
                placeholder="Tell us about your pharmacy workflow"
              />
            </label>
            <Button type="button">Send message</Button>
          </form>
        </aside>
      </section>
    </PublicLayout>
  );
}
