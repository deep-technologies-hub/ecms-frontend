"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { DeliveryZone } from "@/types";

export default function CommandePage() {
  const { lines, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [zonesError, setZonesError] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [remarks, setRemarks] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getDeliveryZones()
      .then((data) => {
        setZones(data);
        if (data.length > 0) setSelectedZoneId(data[0].id);
      })
      .catch(() => setZonesError(true));
  }, []);

  const selectedZone = zones.find((z) => z.id === selectedZoneId);
  const deliveryFee = selectedZone?.deliveryFee ?? 0;
  const total = subtotal + deliveryFee;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (lines.length === 0 || !selectedZoneId) return;

    setSubmitting(true);
    setError(null);

    try {
      const order = await api.createOrder({
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        deliveryZoneId: selectedZoneId,
        remarks: remarks || undefined,
        items: lines.map((l) => ({
          productId: l.product.id,
          quantity: l.quantity,
          selectedVariant: l.selectedVariant,
        })),
      });

      clearCart();
      router.push(`/confirmation?orderId=${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setSubmitting(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-2xl mb-4">Votre panier est vide</h1>
        <p className="text-indigo-950/60 mb-6">
          Parcourez le catalogue pour ajouter des produits.
        </p>
        <Link
          href="/produits"
          className="inline-block rounded-full bg-ochre-500 text-indigo-950 font-semibold px-6 py-3 hover:bg-ochre-400 transition-colors"
        >
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl mb-8">Votre commande</h1>

      <div className="grid sm:grid-cols-5 gap-10">
        {/* Recapitulatif panier */}
        <div className="sm:col-span-2 order-2 sm:order-1">
          <h2 className="font-medium mb-4">Recapitulatif</h2>
          <ul className="flex flex-col gap-4">
            {lines.map((line) => (
              <li
                key={`${line.product.id}-${line.selectedVariant ?? ""}`}
                className="flex justify-between items-start gap-3 bg-white border border-indigo-950/10 rounded-lg p-3"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{line.product.name}</p>
                  {line.selectedVariant && (
                    <p className="text-xs text-indigo-950/50">{line.selectedVariant}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(line.product.id, line.quantity - 1, line.selectedVariant)
                      }
                      className="w-6 h-6 rounded-full border border-indigo-950/20 text-xs hover:bg-indigo-950/5"
                      aria-label="Diminuer la quantite"
                    >
                      −
                    </button>
                    <span className="text-sm w-5 text-center">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(line.product.id, line.quantity + 1, line.selectedVariant)
                      }
                      className="w-6 h-6 rounded-full border border-indigo-950/20 text-xs hover:bg-indigo-950/5"
                      aria-label="Augmenter la quantite"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(line.product.id, line.selectedVariant)}
                      className="text-xs text-red-600 ml-2 hover:underline"
                    >
                      Retirer
                    </button>
                  </div>
                </div>
                <p className="font-semibold text-sm whitespace-nowrap">
                  {formatPrice(line.product.price * line.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-indigo-950/10 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Livraison</span>
              <span>{selectedZone ? formatPrice(deliveryFee) : "—"}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-indigo-950/10">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Formulaire client */}
        <form onSubmit={handleSubmit} className="sm:col-span-3 order-1 sm:order-2 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom complet</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 focus:border-ochre-500 outline-none"
              placeholder="Ex: Aminata Ouedraogo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Telephone</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 focus:border-ochre-500 outline-none"
              placeholder="Ex: +226 70 00 00 00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Adresse de livraison</label>
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 focus:border-ochre-500 outline-none"
              placeholder="Ex: Secteur 15, Ouagadougou"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Zone de livraison</label>
            {zonesError && (
              <p className="text-sm text-red-600">
                Impossible de charger les zones de livraison.
              </p>
            )}
            <select
              required
              value={selectedZoneId ?? ""}
              onChange={(e) => setSelectedZoneId(Number(e.target.value))}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 focus:border-ochre-500 outline-none bg-white"
            >
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.name} — {formatPrice(z.deliveryFee)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Remarques (optionnel)</label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-indigo-950/20 px-3 py-2 focus:border-ochre-500 outline-none"
              placeholder="Instructions particulieres pour la livraison..."
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting || !selectedZoneId}
            className="mt-2 rounded-full bg-ochre-500 text-indigo-950 font-semibold px-6 py-3 hover:bg-ochre-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Envoi en cours..." : `Valider la commande — ${formatPrice(total)}`}
          </button>
        </form>
      </div>
    </div>
  );
}
