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
          className="flex w-full items-start gap-3 rounded-[24px] border border-emerald-100 bg-white/90 p-4 text-left shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200"
          onClick={() => markAsRead(notification.id)}
          type="button"
        >
          <span className="rounded-2xl bg-brand-leaf/50 p-2 text-brand-forest">
            <BellRing className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-brand-ink">{notification.title}</span>
            <span className="mt-1 block text-sm text-brand-muted">{notification.message}</span>
            <span className="mt-2 block text-xs text-brand-muted">{formatDateTime(notification.createdAt)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
