import type { InventoryResponse } from "@/types/api";
import type { InventoryItem } from "@/types/models";
import { mockInventory } from "@/services/mockData";

const delay = async () => new Promise((resolve) => setTimeout(resolve, 300));

export const inventoryService = {
  async fetchInventory(): Promise<InventoryResponse> {
    await delay();
    return {
      data: mockInventory,
      message:
        "API placeholder: replace with GET /inventory and map the backend response into InventoryItem[].",
    };
  },

  async upsertInventory(item: InventoryItem): Promise<InventoryItem> {
    await delay();
    return item;
  },

  async deleteInventory(itemId: string): Promise<{ id: string }> {
    await delay();
    return { id: itemId };
  },
};
