import type { OrderStatus } from "@/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  NOUVELLE: "bg-ochre-500/20 text-ochre-600",
  EN_COURS_DE_LIVRAISON: "bg-blue-500/15 text-blue-700",
  LIVREE: "bg-green-500/15 text-green-700",
  ANNULEE: "bg-red-500/15 text-red-700",
  PAYEE: "bg-indigo-950/10 text-indigo-950",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  NOUVELLE: "Nouvelle",
  EN_COURS_DE_LIVRAISON: "En cours de livraison",
  LIVREE: "Livree",
  ANNULEE: "Annulee",
  PAYEE: "Payee",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

export const ALL_STATUSES: OrderStatus[] = [
  "NOUVELLE",
  "EN_COURS_DE_LIVRAISON",
  "LIVREE",
  "ANNULEE",
  "PAYEE",
];

export { STATUS_LABELS };
