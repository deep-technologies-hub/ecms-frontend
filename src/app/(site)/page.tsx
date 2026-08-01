import Link from "next/link";
import { api } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types";

export default async function HomePage() {
  let products: Product[] = [];
  let apiError = false;

  try {
    products = await api.getProducts();
  } catch {
    apiError = true;
  }

  return (
    <>
      <section className="bg-indigo-950 text-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 flex flex-col gap-6">
          <p className="uppercase tracking-[0.2em] text-ochre-400 text-xs">
            Boutique en ligne
          </p>
          <h1 className="font-display text-4xl sm:text-6xl leading-tight max-w-2xl">
            Commandez en quelques clics, sans creer de compte.
          </h1>
          <p className="text-cream/70 max-w-xl text-lg">
            Parcourez le catalogue, choisissez vos produits, et recevez votre commande
            a l&apos;adresse de votre choix. Simple, rapide, direct.
          </p>
          <div>
            <Link
              href="/produits"
              className="inline-block rounded-full bg-ochre-500 text-indigo-950 font-semibold px-6 py-3 hover:bg-ochre-400 transition-colors"
            >
              Voir le catalogue
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl">Nos produits</h2>
          <Link href="/produits" className="text-ochre-600 text-sm hover:underline">
            Tout voir &rarr;
          </Link>
        </div>

        {apiError && (
          <p className="text-indigo-950/60 bg-white border border-indigo-950/10 rounded-lg p-6">
            Impossible de charger les produits pour le moment. Verifie que l&apos;API
            backend tourne bien sur <code>{process.env.NEXT_PUBLIC_API_URL}</code>.
          </p>
        )}

        {!apiError && products.length === 0 && (
          <p className="text-indigo-950/60">Aucun produit disponible pour le moment.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
