import { BarChart3, Boxes, Home, Info, LayoutDashboard, MapPinned, UserCircle2 } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: UserCircle2 },
  { to: "/about", label: "About", icon: Info },
];

export function Sidebar() {
  return (
    <aside className="w-full rounded-[28px] border border-white/70 bg-white/80 p-4 shadow-soft lg:w-72">
      <div className="mb-6 rounded-3xl bg-brand-ink p-5 text-white">
        <div className="flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-brand-mint">
          <Home className="h-4 w-4" />
          Active network
        </div>
        <h2 className="mt-3 text-2xl font-bold">Real-time medicine exchange</h2>
        <p className="mt-2 text-sm text-slate-200">
          Prioritize nearby pharmacies, approve urgent requests, and keep deliveries visible.
        </p>
      </div>

      <nav aria-label="Main navigation" className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-ink",
                  isActive && "bg-teal-50 text-teal-900 ring-1 ring-teal-100",
                )
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
        <NavLink
          to="/delivery/req-1025"
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-ink",
              isActive && "bg-teal-50 text-teal-900 ring-1 ring-teal-100",
            )
          }
        >
          <MapPinned className="h-4 w-4" />
          Delivery tracking
        </NavLink>
      </nav>
    </aside>
  );
}
