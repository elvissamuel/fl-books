"use client";

import { toBookListStockQuery, type StockFilter } from "@/core/books/stock-filter";
import type { BookStockCount, BookStockListQuery, PaginatedBookStock } from "@/core/books/stock-api";
import { listPrivateBookStock } from "@/infrastructure/books/book-stock-actions";
import { listPrivateBooks } from "@/infrastructure/books/books-actions";
import type { ActionResult } from "@/infrastructure/http/browser-api";

function sortByBookOrder(rows: BookStockCount[], bookIds: string[]) {
  return [...rows].sort((first, second) => bookIds.indexOf(first.id) - bookIds.indexOf(second.id));
}

export async function listFilteredPrivateBookStock(
  query: BookStockListQuery,
  stockFilter: StockFilter,
): Promise<ActionResult<PaginatedBookStock>> {
  const matches = await listPrivateBooks({
    page: query.page,
    size: query.size,
    search: query.search,
    ...toBookListStockQuery(stockFilter),
  });
  if (!matches.ok) return matches;

  const bookIds = matches.data.data.map((book) => book.id);
  if (bookIds.length === 0) return { ok: true, data: { ...matches.data, data: [] } };

  const stock = await listPrivateBookStock({ page: 1, size: bookIds.length, bookIds });
  if (!stock.ok) return stock;

  return { ok: true, data: { ...matches.data, data: sortByBookOrder(stock.data.data, bookIds) } };
}
