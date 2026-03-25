import { create } from "zustand";
import { inventoryService } from "@/services/inventoryService";
import type { InventoryItem } from "@/types/models";

interface InventoryState {
  items: InventoryItem[];
  loading: boolean;
  error: string | null;
  fetchInventory: () => Promise<void>;
  saveItem: (item: InventoryItem) => Promise<void>;
  deleteItem: (itemId: string) => Promise<void>;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchInventory: async () => {
    set({ loading: true, error: null });
    try {
      const response = await inventoryService.fetchInventory();
      set({ items: response.data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to load inventory", loading: false });
    }
  },
  saveItem: async (item) => {
    set({ loading: true, error: null });
    try {
      const saved = await inventoryService.upsertInventory(item);
      set((state) => {
        const exists = state.items.some((entry) => entry.id === saved.id);
        return {
          items: exists
            ? state.items.map((entry) => (entry.id === saved.id ? saved : entry))
            : [saved, ...state.items],
          loading: false,
        };
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to save inventory", loading: false });
    }
  },
  deleteItem: async (itemId) => {
    set({ loading: true, error: null });
    try {
      await inventoryService.deleteInventory(itemId);
      set((state) => ({
        items: state.items.filter((item) => item.id !== itemId),
        loading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to delete inventory", loading: false });
    }
  },
}));
