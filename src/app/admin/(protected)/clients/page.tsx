"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { OrderResponse } from "@/types";

interface ClientSummary {
  name: string;
  phone: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}

function buildClientSummaries(orders: OrderResponse[]): ClientSummary[] {
  const map = new Map<string, ClientSummary>();

  for (const o of orders) {
    const key = o.customerPhone;
    const existing = map.get(key);
    if (existing) {
      existing.ordersCount += 1;
      existing.totalSpent += o.total;
      if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = o.createdAt;
        existing.address = o.customerAddress;
      }
    } else {
      map.set(key, {
        name: o.customerName,
        phone: o.customerPhone,
        address: o.customerAddress,
        ordersCount: 1,
        totalSpent: o.total,
        lastOrderDate: o.createdAt,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
}

export default function AdminClientsPage() {
  const [clients, setClients] = useState<ClientSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getAllOrders()
      .then((orders) => setClients(buildClientSummaries(orders)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-8">
      <h1 className="font-display text-3xl mb-8">Clients</h1>

      {loading && <p className="text-indigo-950/60">Chargement...</p>}
      {!loading && clients.length === 0 && (
        <p className="text-indigo-950/60">Aucun client pour le moment.</p>
      )}

      {clients.length > 0 && (
        <div className="bg-white rounded-lg border border-indigo-950/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream">
              <tr className="text-left text-indigo-950/50">
                <th className="px-4 py-3 font-normal">Nom</th>
                <th className="px-4 py-3 font-normal">Telephone</th>
                <th className="px-4 py-3 font-normal">Derniere adresse</th>
                <th className="px-4 py-3 font-normal">Commandes</th>
                <th className="px-4 py-3 font-normal">Total depense</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.phone} className="border-t border-indigo-950/5">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-indigo-950/70">{c.phone}</td>
                  <td className="px-4 py-3 text-indigo-950/70">{c.address}</td>
                  <td className="px-4 py-3">{c.ordersCount}</td>
                  <td className="px-4 py-3 font-medium">{formatPrice(c.totalSpent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-indigo-950/40 mt-4">
        Cette liste est deduite automatiquement des commandes recues (pas de compte client
        distinct, conformement au parcours de commande sans inscription).
      </p>
    </div>
  );
}
