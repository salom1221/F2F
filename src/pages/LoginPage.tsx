import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/forms/Button";
import { Checkbox } from "@/components/forms/Checkbox";
import { Input } from "@/components/forms/Input";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { useAuthStore } from "@/store/authStore";

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const [email, setEmail] = useState("admin@f2f.local");
  const [password, setPassword] = useState("password123");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await login({ email, password });
    navigate("/dashboard");
  }

  return (
    <PublicLayout>
      <section className="mx-auto grid min-h-[calc(100vh-160px)] max-w-7xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
          <h1 className="text-3xl font-bold text-brand-ink">Pharmacy login</h1>
          <p className="mt-3 text-sm text-brand-muted">Securely access your F2F workspace to manage requests and stock.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Input label="Email address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <Input label="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <div className="flex items-center justify-between gap-4">
              <Checkbox label="Keep me signed in" />
              <Link className="text-sm font-medium text-brand-forest" to="/about">
                Need help?
              </Link>
            </div>
            <Button fullWidth disabled={loading} type="submit">
              {loading ? "Signing in..." : "Sign in"}
            </Button>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
          </form>

          <p className="mt-6 text-sm text-brand-muted">
            New to F2F?{" "}
            <Link className="font-semibold text-brand-forest" to="/signup">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
