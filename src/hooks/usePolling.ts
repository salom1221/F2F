import { useEffect } from "react";

const DEFAULT_INTERVAL = Number(import.meta.env.VITE_POLLING_INTERVAL_MS ?? 30000);

export function usePolling(callback: () => void, interval = DEFAULT_INTERVAL) {
  useEffect(() => {
    const timer = window.setInterval(callback, interval);
    return () => window.clearInterval(timer);
  }, [callback, interval]);
}
