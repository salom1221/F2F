import { useEffect } from "react";
import { AppRouter } from "@/router/AppRouter";
import { ToastViewport } from "@/components/feedback/ToastViewport";
import { useAppBootstrap } from "@/hooks/useAppBootstrap";
import { usePolling } from "@/hooks/usePolling";
import { useNotificationStore } from "@/store/notificationStore";
import { useRequestStore } from "@/store/requestStore";

export default function App() {
  const bootstrap = useAppBootstrap();
  const pollNotifications = useNotificationStore((state) => state.pollNotifications);
  const refreshRequests = useRequestStore((state) => state.fetchRequests);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  usePolling(() => {
    void pollNotifications();
    void refreshRequests();
  });

  return (
    <div className="app-shell min-h-screen text-brand-ink">
      <AppRouter />
      <ToastViewport />
    </div>
  );
}
