"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AddBookStockRequest, BookStockListQuery } from "@/core/books/stock-api";
import type { StockFilter } from "@/core/books/stock-filter";
import { unwrapAction } from "@/features/auth/unwrap-action";
import { bookStockKeys } from "@/features/book-stock/query-keys";
import {
  addPrivateBookStock,
  getPrivateBookStockSummary,
  listPrivateBookStock,
} from "@/infrastructure/books/book-stock-actions";
import { listFilteredPrivateBookStock } from "@/infrastructure/books/filtered-book-stock-actions";

export function usePrivateBookStock(query: BookStockListQuery, stockFilter: StockFilter | null) {
  return useQuery({
    queryKey: bookStockKeys.list(query, stockFilter),
    queryFn: async () => {
      const result = stockFilter
        ? await listFilteredPrivateBookStock(query, stockFilter)
        : await listPrivateBookStock(query);
      return unwrapAction(result);
    },
  });
}

export function usePrivateBookStockSummary(bookId: string) {
  return useQuery({
    queryKey: bookStockKeys.summary(bookId),
    queryFn: async () => unwrapAction(await getPrivateBookStockSummary(bookId)),
    enabled: bookId.length > 0,
  });
}

export function useAddPrivateBookStock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookId, request }: { bookId: string; request: AddBookStockRequest }) => {
      const result = await addPrivateBookStock(bookId, request);
      if (!result.ok) {
        if (result.sessionExpired) {
          window.location.assign("/admin/login");
          return new Promise<never>(() => {});
        }
        throw new Error(result.message);
      }
      return result;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookStockKeys.all }),
  });
}
