import { ArrowRight, Building2, LocateFixed, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/forms/Button";
import { PublicLayout } from "@/components/layout/PublicLayout";

const features = [
  {
    title: "Inventory visibility between pharmacies",
    description: "See nearby medicine availability before patients are turned away.",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    title: "Urgent request routing",
    description: "Send structured requests to nearby pharmacies and let the first responder accept.",
    icon: <LocateFixed className="h-5 w-5" />,
  },
  {
    title: "Third-party delivery tracking",
    description: "Track accepted requests from pickup through handoff with courier status updates.",
    icon: <Truck className="h-5 w-5" />,
  },
];

export function LandingPage() {
  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex rounded-full border border-emerald-200 bg-brand-leaf/40 px-4 py-2 text-sm font-semibold text-brand-forest">
            Real-time pharmacy-to-pharmacy coordination
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-brand-ink sm:text-6xl">
            Keep medicines moving between pharmacies before shortages become lost care.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-brand-muted">
            F2F helps pharmacies request stock from nearby pharmacies, respond quickly, and coordinate delivery through
            a third-party courier workflow. No patient dashboard. No extra noise. Just the operational network.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/signup">
              <Button className="px-6 py-3 text-base">
                Create pharmacy account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button className="px-6 py-3 text-base" variant="secondary">
                Sign in to dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-6 shadow-soft">
          <div className="grid gap-4">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-[28px] bg-brand-surface p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-forest text-brand-leaf">
                  {feature.icon}
                </div>
                <h2 className="mt-4 text-xl font-bold text-brand-ink">{feature.title}</h2>
                <p className="mt-2 text-sm text-brand-muted">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
