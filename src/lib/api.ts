import type {
  Category,
  DeliveryZone,
  OrderPayload,
  OrderResponse,
  Product,
} from "@/types";
import { getStoredToken } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? getStoredToken() : null;

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    const message =
      errorBody?.message ||
      (errorBody?.errors ? JSON.stringify(errorBody.errors) : null) ||
      `Erreur ${res.status}`;
    throw new Error(message);
  }

  // Certaines reponses (DELETE) n'ont pas de corps
  const text = await res.text();
  return text ? JSON.parse(text) : (undefined as T);
}

export const api = {
  getProducts: () => apiFetch<Product[]>("/products"),
  getProduct: (id: number) => apiFetch<Product>(`/products/${id}`),
  getCategories: () => apiFetch<Category[]>("/categories"),

  // Zones de livraison : pas d'endpoint public dedie cote back pour l'instant,
  // on les recupere via un endpoint statique ou a ajouter selon besoin.
  getDeliveryZones: () => apiFetch<DeliveryZone[]>("/delivery-zones"),

  createOrder: (payload: OrderPayload) =>
    apiFetch<OrderResponse>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // --- Admin : commandes ---
  getAllOrders: (status?: string) =>
    apiFetch<OrderResponse[]>(`/orders${status ? `?status=${status}` : ""}`),
  updateOrderStatus: (id: number, status: string) =>
    apiFetch<OrderResponse>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  // --- Admin : produits ---
  getAllProductsAdmin: () => apiFetch<Product[]>("/products/admin/all"),
  createProduct: (payload: Partial<Product>) =>
    apiFetch<Product>("/products/admin", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProduct: (id: number, payload: Partial<Product>) =>
    apiFetch<Product>(`/products/admin/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteProduct: (id: number) =>
    apiFetch<void>(`/products/admin/${id}`, { method: "DELETE" }),

  // --- Admin : zones de livraison ---
  getAllZonesAdmin: () => apiFetch<DeliveryZone[]>("/delivery-zones/admin/all"),
  createZone: (payload: { name: string; deliveryFee: number; active?: boolean }) =>
    apiFetch<DeliveryZone>("/delivery-zones/admin", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateZone: (id: number, payload: { name: string; deliveryFee: number; active?: boolean }) =>
    apiFetch<DeliveryZone>(`/delivery-zones/admin/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteZone: (id: number) =>
    apiFetch<void>(`/delivery-zones/admin/${id}`, { method: "DELETE" }),
};
