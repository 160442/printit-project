
export type QuoteStatus =
  | "SENT"
  | "ACCEPTED"
  | "DECLINED"
  | "EXPIRED";

export interface Quote {
  id: string;
  customRequestId: string;
  preparedByAdminId: string;
  quantity: number;
  material: string;
  unitPrice: string;
  total: string;
  currency: "SYP";
  estimatedProductionDays: number;
  notes?: string | null;
  status: QuoteStatus;
  expiresAt: string;
  createdAt: string;
}

import type { ShippingAddress } from "./order.types";

export type { ShippingAddress } from "./order.types";

export interface AcceptQuoteInput {
  status: "ACCEPTED";
  shippingAddress: ShippingAddress;
}

export interface DeclineQuoteInput {
  status: "DECLINED";
}

export type QuoteDecisionInput =
  | AcceptQuoteInput
  | DeclineQuoteInput;
