import { apiClient } from "@/shared/lib/axios";

import type { Order } from "../types/order.types";
import type { PaginatedResponse } from "../types/pagination.types";
const BASE_URL = "/orders";

export async function getMyOrders(): Promise<
  PaginatedResponse<Order>
> {
  const response = await apiClient.get<
    PaginatedResponse<Order>
  >(BASE_URL);

  return response.data;
}

export async function getOrderById(id: string): Promise<Order> {
  const response = await apiClient.get<Order>(`${BASE_URL}/${id}`);

  return response.data;
}
