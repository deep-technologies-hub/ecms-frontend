import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ecms — Boutique en ligne",
  description: "Catalogue produits, commande simple et rapide, sans creation de compte.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-cream text-indigo-950 font-body antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
