"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { StockThresholdsUpdateRequest } from "@/core/platform-settings/stock-thresholds";
import { unwrapAction } from "@/features/auth/unwrap-action";
import { booksKeys } from "@/features/books/query-keys";
import { platformSettingsKeys } from "@/features/platform-settings/query-keys";
import {
  getStockThresholds,
  updateStockThresholds,
} from "@/infrastructure/platform-settings/stock-thresholds-actions";

export function useStockThresholds() {
  return useQuery({
    queryKey: platformSettingsKeys.stockThresholds(),
    queryFn: async () => unwrapAction(await getStockThresholds()),
    retry: false,
  });
}

export function useUpdateStockThresholds() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: StockThresholdsUpdateRequest) =>
      unwrapAction(await updateStockThresholds(request)),
    onSuccess: (saved) => {
      queryClient.setQueryData(platformSettingsKeys.stockThresholds(), saved);
      return queryClient.invalidateQueries({ queryKey: booksKeys.all });
    },
  });
}
