import { BellRing } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { useNotificationStore } from "@/store/notificationStore";

export function NotificationList() {
  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <button
          key={notification.id}
          className="flex w-full items-start gap-3 rounded-[24px] border border-white/70 bg-white/85 p-4 text-left shadow-soft transition hover:-translate-y-0.5"
          onClick={() => markAsRead(notification.id)}
          type="button"
        >
          <span className="rounded-2xl bg-teal-50 p-2 text-teal-700">
            <BellRing className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-brand-ink">{notification.title}</span>
            <span className="mt-1 block text-sm text-slate-600">{notification.message}</span>
            <span className="mt-2 block text-xs text-slate-500">{formatDateTime(notification.createdAt)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
