"use client";

import { useEffect, useState } from "react";
import type { ReactElement } from "react";

type PantryItem = {
  id: string;
  name: string;
  category: string | null;
  quantity: number;
  unit: string | null;
  location: string; // pantry | fridge | freezer
  notes: string | null;
};

export default function PantryPage(): ReactElement {
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: 1,
    unit: "",
    location: "pantry",
    notes: "",
  });

  async function load(): Promise<void> {
    setLoading(true);
    try {
      const res = await fetch("/api/pantry", { cache: "no-store" });
      const data = (await res.json()) as PantryItem[];
      setItems(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function addItem(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    setError(null);
    const payload = {
      name: form.name,
      category: form.category || null,
      quantity: Number(form.quantity) || 1,
      unit: form.unit || null,
      location: form.location,
      notes: form.notes || null,
    };
    const res = await fetch("/api/pantry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const { error: msg } = (await res.json()) as { error?: string };
      setError(msg || "Failed to add item");
      return;
    }
    setForm({ name: "", category: "", quantity: 1, unit: "", location: "pantry", notes: "" });
    await load();
  }

  async function remove(id: string): Promise<void> {
    await fetch(`/api/pantry/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <main className="min-h-screen p-6 sm:p-12 grid gap-8">
      <div>
        <h1 className="text-2xl font-bold text-green-700">Pantry / Inventory</h1>
        <p className="opacity-90">Add items and track what you have in pantry, fridge, and freezer.</p>
      </div>

      <form onSubmit={addItem} className="grid gap-3 p-4 border rounded bg-white/80 shadow-sm">
        <div className="grid gap-1">
          <label className="text-sm font-medium">Name</label>
          <input className="px-3 py-2 rounded border bg-white text-black" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1">
            <label className="text-sm font-medium">Category</label>
            <input className="px-3 py-2 rounded border bg-white text-black" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div className="grid gap-1">
            <label className="text-sm font-medium">Quantity</label>
            <input type="number" min={0} className="px-3 py-2 rounded border bg-white text-black" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1">
            <label className="text-sm font-medium">Unit</label>
            <input className="px-3 py-2 rounded border bg-white text-black" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
          </div>
          <div className="grid gap-1">
            <label className="text-sm font-medium">Location</label>
            <select className="px-3 py-2 rounded border bg-white text-black" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
              <option value="pantry">Pantry</option>
              <option value="fridge">Fridge</option>
              <option value="freezer">Freezer</option>
            </select>
          </div>
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Notes</label>
          <input className="px-3 py-2 rounded border bg-white text-black" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <button className="h-10 rounded bg-black text-white px-4 w-fit">Add item</button>
        {error && <p className="text-red-600 text-sm" role="alert">{error}</p>}
      </form>

      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Items</h2>
        {loading ? (
          <p>Loading…</p>
        ) : items.length === 0 ? (
          <p className="opacity-90">No items yet.</p>
        ) : (
          <ul className="grid gap-2">
            {items.map((it) => (
              <li key={it.id} className="p-3 border rounded bg-white/80 shadow-sm flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm opacity-80">
                    {it.quantity} {it.unit || ""} • {it.category || "uncategorized"} • {it.location}
                  </div>
                  {it.notes && <div className="text-sm opacity-80">{it.notes}</div>}
                </div>
                <button onClick={() => void remove(it.id)} className="h-9 rounded bg-red-600 text-white px-3">Delete</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}


