const FAQ_ITEMS = [
  {
    question: "Dois-je creer un compte pour commander ?",
    answer:
      "Non. Vous pouvez commander directement en renseignant votre nom, telephone et adresse au moment de valider votre panier.",
  },
  {
    question: "Comment sont calcules les frais de livraison ?",
    answer:
      "Les frais dependent de la zone de livraison choisie. Le montant s'affiche automatiquement avant la validation de la commande.",
  },
  {
    question: "Comment suivre ma commande ?",
    answer:
      "Notre equipe vous contacte directement au numero fourni pour vous tenir informe de l'avancement de la livraison.",
  },
  {
    question: "Puis-je modifier ou annuler ma commande ?",
    answer:
      "Contactez-nous rapidement via le bouton WhatsApp en bas de page, avant l'expedition de votre commande.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl mb-8">Questions frequentes</h1>
      <div className="flex flex-col gap-6">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="border-b border-indigo-950/10 pb-6">
            <h2 className="font-semibold mb-2 text-indigo-950">{item.question}</h2>
            <p className="text-indigo-950/70 leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
