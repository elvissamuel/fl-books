import type { CalculateOrderRequest, OrderFilterRequest } from "@/core/orders/private-api";

export const ordersKeys = {
  all: ["orders"] as const,
  privateList: (query: OrderFilterRequest) => [...ordersKeys.all, "private", query] as const,
  privateDetail: (id: string) => [...ordersKeys.all, "private", "detail", id] as const,
  calculation: (request: CalculateOrderRequest | null, cartVersion: string) =>
    [...ordersKeys.all, "private", "calculation", request, cartVersion] as const,
};
