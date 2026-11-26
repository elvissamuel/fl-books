"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import type { CalculateOrderRequest } from "@/core/orders/private-api";
import { ordersKeys } from "@/features/orders/query-keys";
import { calculatePrivateOrder } from "@/infrastructure/orders/private-orders-actions";

const signInMessage = "Sign in to see your order total.";

async function fetchOrderCalculation(request: CalculateOrderRequest) {
  const result = await calculatePrivateOrder(request);

  if (!result.ok) {
    throw new Error(result.sessionExpired ? signInMessage : result.message);
  }

  return result.data;
}

export function useOrderCalculation(request: CalculateOrderRequest | null, cartVersion: string) {
  return useQuery({
    queryKey: ordersKeys.calculation(request, cartVersion),
    queryFn: request ? () => fetchOrderCalculation(request) : skipToken,
    staleTime: 0,
    retry: false,
  });
}
