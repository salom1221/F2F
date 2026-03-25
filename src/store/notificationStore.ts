import { create } from "zustand";
import { deliveryService } from "@/services/deliveryService";
import type { AppNotification, DeliveryStatus, PharmacyProfile, AnalyticsSnapshot } from "@/types/models";

interface NotificationState {
  notifications: AppNotification[];
  delivery: DeliveryStatus | null;
  profile: PharmacyProfile | null;
  analytics: AnalyticsSnapshot | null;
  loading: boolean;
  pollNotifications: () => Promise<void>;
  fetchDelivery: (requestId: string) => Promise<void>;
  fetchProfile: () => Promise<void>;
  fetchAnalytics: () => Promise<void>;
  markAsRead: (notificationId: string) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  delivery: null,
  profile: null,
  analytics: null,
  loading: false,
  pollNotifications: async () => {
    const response = await deliveryService.fetchNotifications();
    set({ notifications: response.data });
  },
  fetchDelivery: async (requestId) => {
    set({ loading: true });
    const response = await deliveryService.trackDelivery(requestId);
    set({ delivery: response.data, loading: false });
  },
  fetchProfile: async () => {
    const response = await deliveryService.fetchProfile();
    set({ profile: response.data });
  },
  fetchAnalytics: async () => {
    const response = await deliveryService.fetchAnalytics();
    set({ analytics: response.data });
  },
  markAsRead: (notificationId) => {
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    }));
  },
}));
