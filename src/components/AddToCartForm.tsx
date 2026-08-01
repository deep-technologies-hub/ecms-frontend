"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import { parseVariants } from "@/lib/format";

export function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const variants = parseVariants(product.variants);
  const [selectedVariant, setSelectedVariant] = useState(variants[0] ?? undefined);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const outOfStock = product.stock <= 0;

  function handleAdd() {
    addItem(product, quantity, selectedVariant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  function handleAddAndCheckout() {
    addItem(product, quantity, selectedVariant);
    router.push("/commande");
  }

  return (
    <div className="flex flex-col gap-4">
      {variants.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-2">Choisir une option</label>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSelectedVariant(v)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  selectedVariant === v
                    ? "bg-indigo-950 text-cream border-indigo-950"
                    : "border-indigo-950/20 hover:border-indigo-950/50"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">Quantite</label>
        <div className="inline-flex items-center border border-indigo-950/20 rounded-full">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-9 h-9 flex items-center justify-center hover:bg-indigo-950/5 rounded-full"
            aria-label="Diminuer la quantite"
          >
            −
          </button>
          <span className="w-10 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-9 h-9 flex items-center justify-center hover:bg-indigo-950/5 rounded-full"
            aria-label="Augmenter la quantite"
          >
            +
          </button>
        </div>
      </div>

      {outOfStock ? (
        <p className="text-red-600 font-medium">Rupture de stock</p>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 rounded-full border-2 border-indigo-950 text-indigo-950 font-semibold px-6 py-3 hover:bg-indigo-950 hover:text-cream transition-colors"
          >
            {justAdded ? "Ajoute !" : "Ajouter au panier"}
          </button>
          <button
            type="button"
            onClick={handleAddAndCheckout}
            className="flex-1 rounded-full bg-ochre-500 text-indigo-950 font-semibold px-6 py-3 hover:bg-ochre-400 transition-colors"
          >
            Commander maintenant
          </button>
        </div>
      )}
    </div>
  );
}
