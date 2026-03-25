import { useMemo, useState } from "react";
import { InventoryCard } from "@/components/cards/InventoryCard";
import { Button } from "@/components/forms/Button";
import { Input } from "@/components/forms/Input";
import { Select } from "@/components/forms/Select";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useInventoryStore } from "@/store/inventoryStore";
import type { InventoryItem } from "@/types/models";

const emptyForm: InventoryItem = {
  id: "",
  medicineName: "",
  sku: "",
  category: "Analgesic",
  quantity: 0,
  unit: "boxes",
  reorderThreshold: 0,
  expiryDate: "",
  lastUpdated: new Date().toISOString(),
};

export function InventoryPage() {
  const items = useInventoryStore((state) => state.items);
  const saveItem = useInventoryStore((state) => state.saveItem);
  const deleteItem = useInventoryStore((state) => state.deleteItem);
  const [form, setForm] = useState<InventoryItem>(emptyForm);

  const lowStockCount = useMemo(
    () => items.filter((item) => item.quantity <= item.reorderThreshold).length,
    [items],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await saveItem({
      ...form,
      id: form.id || `inv-${Date.now()}`,
      lastUpdated: new Date().toISOString(),
    });
    setForm(emptyForm);
  }

  return (
    <DashboardLayout>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[32px] border border-emerald-100 bg-white/95 p-8 shadow-soft">
          <h1 className="text-3xl font-bold text-brand-ink">Inventory management</h1>
          <p className="mt-3 text-sm text-brand-muted">
            Add, update, or remove items. Connect the form submit action to your inventory API when backend endpoints are ready.
          </p>

          <div className="mt-6 rounded-3xl bg-brand-leaf/40 p-4 text-brand-forest">
            <p className="text-sm font-semibold">Low stock watch</p>
            <p className="mt-1 text-2xl font-bold">{lowStockCount} items near reorder threshold</p>
          </div>

          <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
            <Input label="Medicine name" value={form.medicineName} onChange={(event) => setForm((current) => ({ ...current, medicineName: event.target.value }))} required />
            <Input label="SKU" value={form.sku} onChange={(event) => setForm((current) => ({ ...current, sku: event.target.value }))} required />
            <Select
              label="Category"
              options={[
                { label: "Analgesic", value: "Analgesic" },
                { label: "Antibiotic", value: "Antibiotic" },
                { label: "Chronic Care", value: "Chronic Care" },
                { label: "Respiratory", value: "Respiratory" },
              ]}
              value={form.category}
              onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Quantity" type="number" value={form.quantity} onChange={(event) => setForm((current) => ({ ...current, quantity: Number(event.target.value) }))} required />
              <Input label="Unit" value={form.unit} onChange={(event) => setForm((current) => ({ ...current, unit: event.target.value }))} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Reorder threshold" type="number" value={form.reorderThreshold} onChange={(event) => setForm((current) => ({ ...current, reorderThreshold: Number(event.target.value) }))} required />
              <Input label="Expiry date" type="date" value={form.expiryDate} onChange={(event) => setForm((current) => ({ ...current, expiryDate: event.target.value }))} required />
            </div>
            <Button type="submit">Save inventory item</Button>
          </form>
        </section>

        <section className="space-y-4">
          {items.map((item) => (
            <InventoryCard key={item.id} item={item} onDelete={(itemId) => void deleteItem(itemId)} />
          ))}
        </section>
      </div>
    </DashboardLayout>
  );
}
