import type { CalculateOrderRequest, OrderFilterRequest } from "@/core/orders/private-api";
import type { OrderListParams } from "@/core/orders/types";

export const ordersKeys = {
  all: ["orders"] as const,
  list: (params: OrderListParams) => [...ordersKeys.all, "list", params] as const,
  detail: (id: string) => [...ordersKeys.all, "detail", id] as const,
  privateList: (query: OrderFilterRequest) => [...ordersKeys.all, "private", query] as const,
  privateDetail: (id: string) => [...ordersKeys.all, "private", "detail", id] as const,
  calculation: (request: CalculateOrderRequest | null, cartVersion: string) =>
    [...ordersKeys.all, "private", "calculation", request, cartVersion] as const,
};
