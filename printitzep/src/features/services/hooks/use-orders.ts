import {
  useQuery,
} from "@tanstack/react-query";

import {
  getMyOrders,
  getOrderById,
} from "../api/order.api";

export const orderKeys = {
  all: ["orders"] as const,
  lists: () => [...orderKeys.all, "list"] as const,
  detail: (id: string) => [...orderKeys.all, "detail", id] as const,
};

export function useMyOrders() {
  return useQuery({
    queryKey: orderKeys.lists(),
    queryFn: getMyOrders,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => getOrderById(id),
    enabled: Boolean(id),
  });
}
