import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/forms/Button";
import { Input } from "@/components/forms/Input";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { useAuthStore } from "@/store/authStore";

export function SignupPage() {
  const navigate = useNavigate();
  const signup = useAuthStore((state) => state.signup);
  const loading = useAuthStore((state) => state.loading);
  const [form, setForm] = useState({
    pharmacyName: "Addis Care Pharmacy",
    email: "admin@f2f.local",
    password: "password123",
    licenseNumber: "ETH-PH-4457",
    city: "Addis Ababa",
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signup(form);
    navigate("/dashboard");
  }

  return (
    <PublicLayout>
      <section className="mx-auto grid min-h-[calc(100vh-160px)] max-w-7xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
          <h1 className="text-3xl font-bold text-brand-ink">Register your pharmacy</h1>
          <p className="mt-3 text-sm text-brand-muted">Create a verified F2F account to share inventory and fulfill urgent medicine requests.</p>

          <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <Input label="Pharmacy name" value={form.pharmacyName} onChange={(event) => setForm((current) => ({ ...current, pharmacyName: event.target.value }))} required />
            <Input label="Business email" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} required />
            <Input label="License number" value={form.licenseNumber} onChange={(event) => setForm((current) => ({ ...current, licenseNumber: event.target.value }))} required />
            <Input label="City" value={form.city} onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))} required />
            <div className="sm:col-span-2">
              <Input label="Password" type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} required />
            </div>
            <div className="sm:col-span-2">
              <Button disabled={loading} fullWidth type="submit">
                {loading ? "Creating account..." : "Create pharmacy account"}
              </Button>
            </div>
          </form>

          <p className="mt-6 text-sm text-brand-muted">
            Already registered?{" "}
            <Link className="font-semibold text-brand-forest" to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
