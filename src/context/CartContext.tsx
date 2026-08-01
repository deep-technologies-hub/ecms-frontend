"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { CartLine, Product } from "@/types";

interface CartContextValue {
  lines: CartLine[];
  addItem: (product: Product, quantity: number, variant?: string) => void;
  removeItem: (productId: number, variant?: string) => void;
  updateQuantity: (productId: number, quantity: number, variant?: string) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "ecms-cart";

function lineKey(productId: number, variant?: string) {
  return `${productId}::${variant ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Chargement initial depuis sessionStorage (survit a un refresh, pas a la fermeture du navigateur)
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // sessionStorage indisponible : on continue avec un panier vide
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // stockage plein ou indisponible : on ignore, le panier reste en memoire
    }
  }, [lines, hydrated]);

  function addItem(product: Product, quantity: number, variant?: string) {
    setLines((prev) => {
      const key = lineKey(product.id, variant);
      const existing = prev.find((l) => lineKey(l.product.id, l.selectedVariant) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l.product.id, l.selectedVariant) === key
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { product, quantity, selectedVariant: variant }];
    });
  }

  function removeItem(productId: number, variant?: string) {
    const key = lineKey(productId, variant);
    setLines((prev) => prev.filter((l) => lineKey(l.product.id, l.selectedVariant) !== key));
  }

  function updateQuantity(productId: number, quantity: number, variant?: string) {
    if (quantity <= 0) {
      removeItem(productId, variant);
      return;
    }
    const key = lineKey(productId, variant);
    setLines((prev) =>
      prev.map((l) =>
        lineKey(l.product.id, l.selectedVariant) === key ? { ...l, quantity } : l
      )
    );
  }

  function clearCart() {
    setLines([]);
  }

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <CartContext.Provider
      value={{ lines, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit etre utilise a l'interieur de <CartProvider>");
  return ctx;
}
