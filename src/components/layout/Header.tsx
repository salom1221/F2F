import { Bell, Pill, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/forms/Button";
import { useNotificationStore } from "@/store/notificationStore";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const notifications = useNotificationStore((state) => state.notifications);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            aria-label="Open navigation"
            className="inline-flex rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={onMenuClick}
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link className="flex items-center gap-3 text-brand-ink no-underline" to="/">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-ink text-white shadow-soft">
              <Pill className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">F2F</div>
              <div className="text-lg font-bold">Pharmacy Network</div>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="hidden rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 md:inline-flex"
          >
            Workspace
          </Link>
          <Button className="relative" variant="secondary">
            <Bell className="mr-2 h-4 w-4" />
            Alerts
            {unread > 0 ? (
              <span className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-rose-500 px-2 py-0.5 text-xs text-white">
                {unread}
              </span>
            ) : null}
          </Button>
        </div>
      </div>
    </header>
  );
}
