"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { StatusBadge } from "@/components/StatusBadge";
import type { OrderResponse } from "@/types";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [zonesCount, setZonesCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getAllOrders(), api.getDeliveryZones()])
      .then(([orderData, zoneData]) => {
        setOrders(orderData);
        setZonesCount(zoneData.length);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalOrders = orders.length;
  const pending = orders.filter((o) => o.status === "NOUVELLE").length;
  const delivered = orders.filter((o) => o.status === "LIVREE").length;
  const uniqueClients = new Set(orders.map((o) => o.customerPhone)).size;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Tableau de bord</h1>
        <span className="text-sm text-indigo-950/50">Super Administrateur</span>
      </div>

      {loading ? (
        <p className="text-indigo-950/60">Chargement...</p>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Commandes totales" value={totalOrders} color="text-blue-600" />
            <StatCard label="En attente" value={pending} color="text-ochre-600" />
            <StatCard label="Livrees" value={delivered} color="text-green-600" />
            <StatCard label="Clients" value={uniqueClients} color="text-indigo-950" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-lg border border-indigo-950/10 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-medium">Commandes recentes</h2>
                <Link href="/admin/commandes" className="text-sm text-ochre-600 hover:underline">
                  Voir tout
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <p className="text-sm text-indigo-950/50">Aucune commande pour le moment.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-indigo-950/50 border-b border-indigo-950/10">
                      <th className="pb-2 font-normal">N° Commande</th>
                      <th className="pb-2 font-normal">Client</th>
                      <th className="pb-2 font-normal">Zone</th>
                      <th className="pb-2 font-normal">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((o) => (
                      <tr key={o.id} className="border-b border-indigo-950/5 last:border-0">
                        <td className="py-2.5 font-medium">#{o.id}</td>
                        <td className="py-2.5">{o.customerName}</td>
                        <td className="py-2.5 text-indigo-950/70">{o.deliveryZoneName}</td>
                        <td className="py-2.5">
                          <StatusBadge status={o.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-lg border border-indigo-950/10 p-5">
                <h2 className="font-medium mb-3">Actions rapides</h2>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/admin/commandes"
                    className="rounded-lg border border-indigo-950/10 px-3 py-2 text-sm hover:bg-cream transition-colors"
                  >
                    Gerer les commandes
                  </Link>
                  <Link
                    href="/admin/zones"
                    className="rounded-lg border border-indigo-950/10 px-3 py-2 text-sm hover:bg-cream transition-colors"
                  >
                    Zones de livraison
                  </Link>
                  <Link
                    href="/admin/produits"
                    className="rounded-lg border border-indigo-950/10 px-3 py-2 text-sm hover:bg-cream transition-colors"
                  >
                    Gerer les produits
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-indigo-950/10 p-5">
                <h2 className="font-medium mb-2">Zones actives</h2>
                <p className="text-sm text-indigo-950/70">
                  {zonesCount ?? 0} zone{(zonesCount ?? 0) > 1 ? "s" : ""} active
                  {(zonesCount ?? 0) > 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-lg border border-indigo-950/10 p-4">
      <p className="text-xs uppercase tracking-wide text-indigo-950/50 mb-1">{label}</p>
      <p className={`text-2xl font-semibold ${color}`}>{value}</p>
    </div>
  );
}
