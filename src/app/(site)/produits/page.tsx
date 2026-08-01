import { api } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types";

export default async function ProduitsPage() {
  let products: Product[] = [];
  let apiError = false;

  try {
    products = await api.getProducts();
  } catch {
    apiError = true;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl sm:text-4xl mb-8">Catalogue</h1>

      {apiError && (
        <p className="text-indigo-950/60 bg-white border border-indigo-950/10 rounded-lg p-6">
          Impossible de charger les produits pour le moment. Reessaie plus tard.
        </p>
      )}

      {!apiError && products.length === 0 && (
        <p className="text-indigo-950/60">Aucun produit disponible pour le moment.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
