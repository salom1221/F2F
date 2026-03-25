import type { AnalyticsResponse, DeliveryResponse, NotificationsResponse, ProfileResponse } from "@/types/api";
import { mockAnalytics, mockDelivery, mockNotifications, mockProfile } from "@/services/mockData";

const delay = async () => new Promise((resolve) => setTimeout(resolve, 280));

export const deliveryService = {
  async trackDelivery(_requestId: string): Promise<DeliveryResponse> {
    await delay();
    return {
      data: mockDelivery,
      message:
        "API placeholder: replace with GET /deliveries/:requestId to reflect the courier partner's real-time status.",
    };
  },

  async fetchNotifications(): Promise<NotificationsResponse> {
    await delay();
    return {
      data: mockNotifications,
      message:
        "API placeholder: replace with GET /notifications or websocket events for pharmacy alerts.",
    };
  },

  async fetchProfile(): Promise<ProfileResponse> {
    await delay();
    return {
      data: mockProfile,
      message:
        "API placeholder: replace with GET /pharmacies/me to load pharmacy profile and verification state.",
    };
  },

  async fetchAnalytics(): Promise<AnalyticsResponse> {
    await delay();
    return {
      data: mockAnalytics,
      message:
        "API placeholder: replace with GET /analytics/dashboard for demand, fulfillment, and stock trend metrics.",
    };
  },
};
