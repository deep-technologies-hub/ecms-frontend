export interface Category {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
  children: Category[];
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  imageUrl: string | null;
  variants: string | null; // ex: "S,M,L,XL"
  active: boolean;
  isNew: boolean;
  isFeatured: boolean;
  categoryId: number | null;
  categoryName: string | null;
}

export interface DeliveryZone {
  id: number;
  name: string;
  deliveryFee: number;
  active: boolean;
}

export type OrderStatus =
  | "NOUVELLE"
  | "EN_COURS_DE_LIVRAISON"
  | "LIVREE"
  | "ANNULEE"
  | "PAYEE";

export interface OrderItemPayload {
  productId: number;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderPayload {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryZoneId: number;
  remarks?: string;
  items: OrderItemPayload[];
}

export interface OrderItemResponse {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  selectedVariant: string | null;
}

export interface OrderResponse {
  id: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryZoneName: string;
  remarks: string | null;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  items: OrderItemResponse[];
  createdAt: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}
