"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Category, Product } from "@/types";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
  imageUrl: "",
  variants: "",
  categoryId: "",
  active: true,
  isNew: false,
  isFeatured: false,
};

export default function AdminProduitsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  function loadData() {
    setLoading(true);
    Promise.all([api.getAllProductsAdmin(), api.getCategories()])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .finally(() => setLoading(false));
  }

  function openCreateForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setError(null);
  }

  function openEditForm(product: Product) {
    setForm({
      name: product.name,
      description: product.description ?? "",
      price: String(product.price),
      stock: String(product.stock),
      imageUrl: product.imageUrl ?? "",
      variants: product.variants ?? "",
      categoryId: product.categoryId ? String(product.categoryId) : "",
      active: product.active,
      isNew: product.isNew,
      isFeatured: product.isFeatured,
    });
    setEditingId(product.id);
    setShowForm(true);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      description: form.description || undefined,
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl || undefined,
      variants: form.variants || undefined,
      categoryId: form.categoryId ? Number(form.categoryId) : undefined,
      active: form.active,
      isNew: form.isNew,
      isFeatured: form.isFeatured,
    };

    try {
      if (editingId) {
        const updated = await api.updateProduct(editingId, payload);
        setProducts((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
      } else {
        const created = await api.createProduct(payload);
        setProducts((prev) => [created, ...prev]);
      }
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer ce produit ?")) return;
    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Impossible de supprimer ce produit");
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Produits</h1>
        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-ochre-500 text-white text-sm font-medium px-4 py-2 hover:bg-ochre-600 transition-colors"
        >
          + Nouveau produit
        </button>
      </div>

      {loading && <p className="text-indigo-950/60">Chargement...</p>}

      {!loading && products.length > 0 && (
        <div className="bg-white rounded-lg border border-indigo-950/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream">
              <tr className="text-left text-indigo-950/50">
                <th className="px-4 py-3 font-normal">Nom</th>
                <th className="px-4 py-3 font-normal">Categorie</th>
                <th className="px-4 py-3 font-normal">Prix</th>
                <th className="px-4 py-3 font-normal">Stock</th>
                <th className="px-4 py-3 font-normal">Statut</th>
                <th className="px-4 py-3 font-normal"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-indigo-950/5">
                  <td className="px-4 py-3 font-medium">
                    {p.name}
                    <div className="flex gap-1 mt-1">
                      {p.isNew && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-green-500/15 text-green-700">
                          Nouveau
                        </span>
                      )}
                      {p.isFeatured && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-ochre-500/15 text-ochre-600">
                          Vedette
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-indigo-950/70">{p.categoryName ?? "—"}</td>
                  <td className="px-4 py-3">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        p.active
                          ? "bg-green-500/15 text-green-700"
                          : "bg-indigo-950/10 text-indigo-950/50"
                      }`}
                    >
                      {p.active ? "Actif" : "Inactif"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openEditForm(p)}
                      className="text-ochre-600 hover:underline mr-3"
                    >
                      Modifier
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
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

      {showForm && (
        <div
          className="fixed inset-0 bg-indigo-950/40 flex items-center justify-center z-50 p-4"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <h2 className="font-display text-xl">
              {editingId ? "Modifier le produit" : "Nouveau produit"}
            </h2>

            <div>
              <label className="block text-sm font-medium mb-1">Nom</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={2}
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Prix (FCFA)</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Stock</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Categorie</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm bg-white focus:border-ochre-500 outline-none"
              >
                <option value="">— Aucune —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Image (URL)</label>
              <input
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Variantes (separees par virgule)
              </label>
              <input
                value={form.variants}
                onChange={(e) => setForm({ ...form, variants: e.target.value })}
                placeholder="Ex: 128Go, 256Go, 512Go"
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 text-sm focus:border-ochre-500 outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                />
                Actif
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isNew}
                  onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                />
                Badge &quot;Nouveau&quot;
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                Badge &quot;Vedette&quot;
              </label>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-lg bg-ochre-500 text-white text-sm font-medium py-2.5 hover:bg-ochre-600 transition-colors disabled:opacity-50"
              >
                {saving ? "Enregistrement..." : editingId ? "Mettre a jour" : "Creer"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-indigo-950/20 text-sm px-4 hover:bg-cream transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
