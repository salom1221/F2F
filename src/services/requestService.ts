import type {
  NearbyPharmaciesResponse,
  RequestListResponse,
} from "@/types/api";
import type { MedicineRequest } from "@/types/models";
import { mockNearbyPharmacies, mockRequests } from "@/services/mockData";

const delay = async () => new Promise((resolve) => setTimeout(resolve, 325));

export const requestService = {
  async fetchRequests(): Promise<RequestListResponse> {
    await delay();
    return {
      data: mockRequests,
      message:
        "API placeholder: replace with GET /requests to hydrate incoming and outgoing pharmacy requests.",
    };
  },

  async fetchNearbyPharmacies(): Promise<NearbyPharmaciesResponse> {
    await delay();
    return {
      data: mockNearbyPharmacies,
      message:
        "API placeholder: replace with GET /pharmacies/nearby?medicine=... for location-aware availability.",
    };
  },

  async acceptRequest(requestId: string): Promise<MedicineRequest> {
    await delay();
    const target = mockRequests.find((request) => request.id === requestId);
    if (!target) {
      throw new Error("Request not found.");
    }
    return { ...target, status: "accepted" };
  },

  async declineRequest(requestId: string): Promise<MedicineRequest> {
    await delay();
    const target = mockRequests.find((request) => request.id === requestId);
    if (!target) {
      throw new Error("Request not found.");
    }
    return { ...target, status: "declined" };
  },
};
