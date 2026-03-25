import { BellRing } from "lucide-react";
import { useNotificationStore } from "@/store/notificationStore";

export function ToastViewport() {
  const notifications = useNotificationStore((state) => state.notifications.slice(0, 2));

  return (
    <div
      aria-live="polite"
      aria-label="Live notifications"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3"
    >
      {notifications.filter((notification) => !notification.read).map((notification) => (
        <div
          key={notification.id}
          className="pointer-events-auto rounded-3xl border border-emerald-700/20 bg-brand-forest px-4 py-4 text-white shadow-soft"
        >
          <div className="flex items-start gap-3">
            <BellRing className="mt-0.5 h-4 w-4 text-brand-leaf" />
            <div>
              <p className="text-sm font-semibold">{notification.title}</p>
              <p className="mt-1 text-sm text-slate-200">{notification.message}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
