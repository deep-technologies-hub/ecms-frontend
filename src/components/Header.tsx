"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-indigo-950 text-cream border-b border-ochre-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-wide">
          Ecms<span className="text-ochre-400">.</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/produits" className="hover:text-ochre-400 transition-colors">
            Catalogue
          </Link>
          <Link href="/a-propos" className="hover:text-ochre-400 transition-colors">
            A propos
          </Link>
          <Link href="/faq" className="hover:text-ochre-400 transition-colors">
            FAQ
          </Link>
        </nav>

        <Link
          href="/commande"
          className="relative flex items-center gap-2 rounded-full bg-ochre-500 text-indigo-950 px-4 py-2 text-sm font-semibold hover:bg-ochre-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950"
        >
          Panier
          {itemCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 rounded-full bg-indigo-950 text-ochre-400 text-xs px-1">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
