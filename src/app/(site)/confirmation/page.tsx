import Link from "next/link";

export default function ConfirmationPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center flex flex-col items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-ochre-500 flex items-center justify-center text-indigo-950 text-3xl">
        ✓
      </div>
      <h1 className="font-display text-3xl">Commande confirmee !</h1>
      {searchParams.orderId && (
        <p className="text-indigo-950/60">
          Numero de commande : <span className="font-semibold">#{searchParams.orderId}</span>
        </p>
      )}
      <p className="text-indigo-950/70 max-w-md">
        Merci pour votre commande. Nous vous contacterons rapidement au numero indique
        pour confirmer la livraison.
      </p>
      <Link
        href="/produits"
        className="mt-4 inline-block rounded-full bg-indigo-950 text-cream font-semibold px-6 py-3 hover:bg-indigo-900 transition-colors"
      >
        Continuer mes achats
      </Link>
    </div>
  );
}
