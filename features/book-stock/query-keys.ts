import type { BookStockListQuery } from "@/core/books/stock-api";
import type { StockFilter } from "@/core/books/stock-filter";

export const bookStockKeys = {
  all: ["book-stock"] as const,
  list: (query: BookStockListQuery, stockFilter: StockFilter | null) =>
    [...bookStockKeys.all, "list", query, stockFilter] as const,
  summary: (bookId: string) => [...bookStockKeys.all, "summary", bookId] as const,
};
