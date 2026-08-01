"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { StatusBadge, ALL_STATUSES, STATUS_LABELS } from "@/components/StatusBadge";
import type { OrderResponse, OrderStatus } from "@/types";

export default function AdminCommandesPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<OrderStatus | "TOUTES">("TOUTES");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    loadOrders();
  }, [filter]);

  function loadOrders() {
    setLoading(true);
    setError(null);
    api
      .getAllOrders(filter === "TOUTES" ? undefined : filter)
      .then(setOrders)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement"))
      .finally(() => setLoading(false));
  }

  async function handleStatusChange(orderId: number, status: OrderStatus) {
    setUpdatingId(orderId);
    try {
      const updated = await api.updateOrderStatus(orderId, status);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Impossible de mettre a jour le statut");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="font-display text-3xl">Commandes</h1>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as OrderStatus | "TOUTES")}
          className="rounded-lg border border-indigo-950/20 px-3 py-2 bg-white text-sm"
        >
          <option value="TOUTES">Toutes les commandes</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-indigo-950/60">Chargement...</p>}
      {error && (
        <p className="text-red-600 bg-white border border-indigo-950/10 rounded-lg p-4">
          {error}
        </p>
      )}
      {!loading && !error && orders.length === 0 && (
        <p className="text-indigo-950/60">Aucune commande pour ce filtre.</p>
      )}

      <div className="flex flex-col gap-3">
        {orders.map((order) => {
          const isExpanded = expandedId === order.id;
          return (
            <div
              key={order.id}
              className="bg-white border border-indigo-950/10 rounded-lg overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : order.id)}
                className="w-full flex items-center justify-between gap-4 p-4 text-left"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-semibold text-sm shrink-0">#{order.id}</span>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{order.customerName}</p>
                    <p className="text-xs text-indigo-950/50">{order.customerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-semibold text-sm hidden sm:inline">
                    {formatPrice(order.total)}
                  </span>
                  <StatusBadge status={order.status} />
                  <span className="text-indigo-950/40">{isExpanded ? "▲" : "▼"}</span>
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-indigo-950/10 p-4 flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-indigo-950/50 mb-1">Adresse</p>
                      <p>{order.customerAddress}</p>
                    </div>
                    <div>
                      <p className="text-indigo-950/50 mb-1">Zone de livraison</p>
                      <p>{order.deliveryZoneName}</p>
                    </div>
                    {order.remarks && (
                      <div className="sm:col-span-2">
                        <p className="text-indigo-950/50 mb-1">Remarques</p>
                        <p>{order.remarks}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="text-indigo-950/50 mb-2 text-sm">Produits</p>
                    <ul className="flex flex-col gap-2">
                      {order.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex justify-between text-sm bg-cream rounded-md px-3 py-2"
                        >
                          <span>
                            {item.productName}
                            {item.selectedVariant && ` (${item.selectedVariant})`} ×{" "}
                            {item.quantity}
                          </span>
                          <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between text-sm pt-2 border-t border-indigo-950/10">
                    <span>Sous-total</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Livraison</span>
                    <span>{formatPrice(order.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                  </div>

                  <div className="pt-3 border-t border-indigo-950/10">
                    <label className="block text-sm font-medium mb-2">
                      Changer le statut
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ALL_STATUSES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          disabled={updatingId === order.id || s === order.status}
                          onClick={() => handleStatusChange(order.id, s)}
                          className={`px-3 py-1.5 rounded-full text-xs border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                            s === order.status
                              ? "bg-indigo-950 text-cream border-indigo-950"
                              : "border-indigo-950/20 hover:border-indigo-950/50"
                          }`}
                        >
                          {STATUS_LABELS[s]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
