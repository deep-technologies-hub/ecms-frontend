"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const NAV_ITEMS = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/commandes", label: "Commandes" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/zones", label: "Zones de livraison" },
  { href: "/admin/produits", label: "Produits" },
];

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/admin/login");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream text-indigo-950/50">
        Chargement...
      </div>
    );
  }

  if (!user) {
    // Le useEffect va rediriger ; on evite d'afficher le contenu proteger entre-temps
    return null;
  }

  return (
    <div className="min-h-screen flex bg-cream">
      <aside className="w-60 shrink-0 bg-indigo-950 text-cream flex flex-col">
        <div className="p-6">
          <p className="font-display text-xl">Ecms</p>
          <p className="text-xs text-cream/50">Administration</p>
        </div>
        <nav className="flex-1 flex flex-col gap-1 px-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-cream/80 hover:bg-white/10 hover:text-cream transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 flex flex-col gap-2">
          <p className="text-xs text-cream/50 truncate">{user.name}</p>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/admin/login");
            }}
            className="text-xs text-left text-cream/60 hover:text-cream"
          >
            Se deconnecter
          </button>
          <Link href="/" className="text-xs text-cream/40 hover:text-cream/70">
            &larr; Retour au site
          </Link>
        </div>
      </aside>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
