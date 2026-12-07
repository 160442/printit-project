
export type OrderSource = "CATALOG" | "CUSTOM";

export type OrderStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "READY_FOR_DELIVERY"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type OrderItemSourceType = "CATALOG" | "CUSTOM";

export type FulfillmentMode = "IN_STOCK" | "MADE_TO_ORDER";

export interface ShippingAddress {
  recipientName: string;
  phone: string;
  city: string;
  details: string;
  latitude?: number;
  longitude?: number;
}

export interface OrderItem {
  id: string;
  orderId: string;
  sourceType: OrderItemSourceType;
  productVariantId?: string | null;
  quoteId?: string | null;
  title: string;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
  reviewed: boolean;
  material?: string | null;
  color?: string | null;
  fulfillmentMode: FulfillmentMode;
  estimatedProductionDays?: number | null;
}

export interface Order {
  id: string;
  customerId: string;
  source: OrderSource;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: string;
  shippingFee: string;
  total: string;
  currency: "SYP";
  createdAt: string;
  updatedAt: string;
}
