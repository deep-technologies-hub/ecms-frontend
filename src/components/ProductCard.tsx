"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  }

  return (
    <div className="group flex flex-col rounded-lg overflow-hidden border border-indigo-950/10 bg-white hover:shadow-lg transition-shadow">
      <Link href={`/produits/${product.id}`} className="block">
        <div className="relative aspect-square bg-cream flex items-center justify-center overflow-hidden">
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {product.isNew && (
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-green-500 text-white">
                Nouveau
              </span>
            )}
            {product.isFeatured && (
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-ochre-500 text-white">
                Vedette
              </span>
            )}
          </div>
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <span className="font-display text-4xl text-indigo-950/20">
              {product.name.charAt(0)}
            </span>
          )}
        </div>
        <div className="p-4 pb-2 flex flex-col gap-1">
          <h3 className="font-medium text-indigo-950">{product.name}</h3>
          {product.categoryName && (
            <p className="text-xs uppercase tracking-wide text-indigo-950/50">
              {product.categoryName}
            </p>
          )}
          <p className="mt-1 font-semibold text-ochre-600">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={product.stock <= 0}
          className="w-full rounded-lg bg-ochre-500 text-white text-sm font-medium py-2 hover:bg-ochre-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {product.stock <= 0 ? "Rupture de stock" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
}
