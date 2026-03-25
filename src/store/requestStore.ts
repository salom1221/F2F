import { create } from "zustand";
import { requestService } from "@/services/requestService";
import type { MedicineRequest, NearbyPharmacy } from "@/types/models";

interface RequestState {
  requests: MedicineRequest[];
  nearbyPharmacies: NearbyPharmacy[];
  loading: boolean;
  error: string | null;
  fetchRequests: () => Promise<void>;
  fetchNearbyPharmacies: () => Promise<void>;
  acceptRequest: (requestId: string) => Promise<void>;
  declineRequest: (requestId: string) => Promise<void>;
}

export const useRequestStore = create<RequestState>((set) => ({
  requests: [],
  nearbyPharmacies: [],
  loading: false,
  error: null,
  fetchRequests: async () => {
    set({ loading: true, error: null });
    try {
      const response = await requestService.fetchRequests();
      set({ requests: response.data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load requests", loading: false });
    }
  },
  fetchNearbyPharmacies: async () => {
    try {
      const response = await requestService.fetchNearbyPharmacies();
      set({ nearbyPharmacies: response.data });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load nearby pharmacies" });
    }
  },
  acceptRequest: async (requestId) => {
    const updated = await requestService.acceptRequest(requestId);
    set((state) => ({
      requests: state.requests.map((request) =>
        request.id === requestId ? updated : request,
      ),
    }));
  },
  declineRequest: async (requestId) => {
    const updated = await requestService.declineRequest(requestId);
    set((state) => ({
      requests: state.requests.map((request) =>
        request.id === requestId ? updated : request,
      ),
    }));
  },
}));
