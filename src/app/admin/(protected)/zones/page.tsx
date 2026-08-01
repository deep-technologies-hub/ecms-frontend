"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { DeliveryZone } from "@/types";

export default function AdminZonesPage() {
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [fee, setFee] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadZones();
  }, []);

  function loadZones() {
    setLoading(true);
    api
      .getAllZonesAdmin()
      .then(setZones)
      .finally(() => setLoading(false));
  }

  function resetForm() {
    setName("");
    setFee("");
    setEditingId(null);
    setError(null);
  }

  function startEdit(zone: DeliveryZone) {
    setEditingId(zone.id);
    setName(zone.name);
    setFee(String(zone.deliveryFee));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = { name, deliveryFee: Number(fee), active: true };

    try {
      if (editingId) {
        const updated = await api.updateZone(editingId, payload);
        setZones((prev) => prev.map((z) => (z.id === editingId ? updated : z)));
      } else {
        const created = await api.createZone(payload);
        setZones((prev) => [...prev, created]);
      }
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer cette zone de livraison ?")) return;
    try {
      await api.deleteZone(id);
      setZones((prev) => prev.filter((z) => z.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Impossible de supprimer cette zone");
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display text-3xl mb-8">Zones de livraison</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {loading && <p className="text-indigo-950/60">Chargement...</p>}
          {!loading && zones.length === 0 && (
            <p className="text-indigo-950/60">Aucune zone configuree.</p>
          )}

          {zones.length > 0 && (
            <div className="bg-white rounded-lg border border-indigo-950/10 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-cream">
                  <tr className="text-left text-indigo-950/50">
                    <th className="px-4 py-3 font-normal">Nom</th>
                    <th className="px-4 py-3 font-normal">Frais</th>
                    <th className="px-4 py-3 font-normal">Statut</th>
                    <th className="px-4 py-3 font-normal"></th>
                  </tr>
                </thead>
                <tbody>
                  {zones.map((z) => (
                    <tr key={z.id} className="border-t border-indigo-950/5">
                      <td className="px-4 py-3 font-medium">{z.name}</td>
                      <td className="px-4 py-3">{formatPrice(z.deliveryFee)}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${
                            z.active
                              ? "bg-green-500/15 text-green-700"
                              : "bg-indigo-950/10 text-indigo-950/50"
                          }`}
                        >
                          {z.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(z)}
                          className="text-ochre-600 hover:underline mr-3"
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(z.id)}
                          className="text-red-600 hover:underline"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg border border-indigo-950/10 p-5 h-fit flex flex-col gap-4"
        >
          <h2 className="font-medium">
            {editingId ? "Modifier la zone" : "Nouvelle zone"}
          </h2>

          <div>
            <label className="block text-sm font-medium mb-1">Nom de la zone</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              placeholder="Ex: Centre-ville"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Frais de livraison (FCFA)</label>
            <input
              required
              type="number"
              min="0"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              placeholder="Ex: 1000"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-ochre-500 text-white text-sm font-medium py-2 hover:bg-ochre-600 transition-colors disabled:opacity-50"
            >
              {saving ? "Enregistrement..." : editingId ? "Mettre a jour" : "Ajouter"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-indigo-950/20 text-sm px-4 hover:bg-cream transition-colors"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
