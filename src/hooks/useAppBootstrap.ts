import { useCallback } from "react";
import { useInventoryStore } from "@/store/inventoryStore";
import { useNotificationStore } from "@/store/notificationStore";
import { useRequestStore } from "@/store/requestStore";

export function useAppBootstrap() {
  const fetchInventory = useInventoryStore((state) => state.fetchInventory);
  const fetchRequests = useRequestStore((state) => state.fetchRequests);
  const fetchNearbyPharmacies = useRequestStore((state) => state.fetchNearbyPharmacies);
  const pollNotifications = useNotificationStore((state) => state.pollNotifications);
  const fetchProfile = useNotificationStore((state) => state.fetchProfile);

  return useCallback(async () => {
    await Promise.all([
      fetchInventory(),
      fetchRequests(),
      fetchNearbyPharmacies(),
      pollNotifications(),
      fetchProfile(),
    ]);
  }, [fetchInventory, fetchNearbyPharmacies, fetchProfile, fetchRequests, pollNotifications]);
}
