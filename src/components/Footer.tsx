import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-indigo-950 text-cream/70 border-t border-ochre-500/20 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row justify-between gap-6 text-sm">
        <p>&copy; {new Date().getFullYear()} Ecms. Tous droits reserves.</p>
        <div className="flex gap-6">
          <Link href="/cgv" className="hover:text-ochre-400 transition-colors">
            Conditions generales de vente
          </Link>
          <Link href="/faq" className="hover:text-ochre-400 transition-colors">
            FAQ
          </Link>
          <Link href="/a-propos" className="hover:text-ochre-400 transition-colors">
            A propos
          </Link>
        </div>
      </div>
    </footer>
  );
}
