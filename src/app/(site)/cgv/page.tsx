export default function CgvPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl mb-6">Conditions generales de vente</h1>
      <div className="text-indigo-950/80 leading-relaxed flex flex-col gap-6">
        <section>
          <h2 className="font-semibold text-lg mb-2 text-indigo-950">1. Commandes</h2>
          <p>
            Les commandes sont passees directement depuis le site, sans creation de
            compte. Les informations demandees (nom, telephone, adresse) servent
            uniquement a la livraison de votre commande.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2 text-indigo-950">2. Livraison</h2>
          <p>
            Les frais de livraison varient selon la zone choisie lors de la commande.
            Le montant exact est indique avant la validation finale.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2 text-indigo-950">3. Paiement</h2>
          <p>
            Le paiement s&apos;effectue selon les modalites communiquees par notre equipe
            lors de la confirmation de votre commande.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-lg mb-2 text-indigo-950">4. Annulation</h2>
          <p>
            Toute demande d&apos;annulation doit etre faite avant l&apos;expedition de la
            commande, en nous contactant via WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
}
