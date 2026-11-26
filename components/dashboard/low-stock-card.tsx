"use client";

import Link from "next/link";
import { compactCardClassName, compactCardTitleClassName } from "@/components/dashboard/compact-card-styles";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import type { BookListQuery } from "@/core/books/private-api";
import { usePrivateBooks } from "@/features/books/use-books";

const lowestStockQuery: BookListQuery = {
  page: 1,
  size: 3,
  sortBy: "stockQuantity",
  direction: "ASC",
};

function MessageRow({ message }: { message: string }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={2} className="px-0 py-3 text-center text-xs text-neutral-500">
        {message}
      </TableCell>
    </TableRow>
  );
}

export function LowStockCard() {
  const books = usePrivateBooks(lowestStockQuery);
  const rows = books.data?.data ?? [];
  const hasNoBooks = books.isSuccess && rows.length === 0;

  return (
    <Card size="sm" className={`${compactCardClassName} ring-neutral-200/80`}>
      <CardHeader className="items-center">
        <CardTitle className={compactCardTitleClassName}>Lowest stock books</CardTitle>
        <CardAction className="self-center">
          <Link href="/admin/stock-count" className="text-[13px] text-neutral-500 hover:text-neutral-800">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <AnimatedMessage message={books.error?.message} className="mb-2 text-[13px] text-danger" />
        <Table>
          <TableHeader>
            <TableRow className="border-neutral-100 hover:bg-transparent">
              <TableHead className="h-6 px-0 text-xs font-medium text-neutral-500">Book name</TableHead>
              <TableHead className="h-6 px-0 text-right text-xs font-medium text-neutral-500">
                Available stock
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {books.isLoading ? <MessageRow message="Loading books…" /> : null}
            {hasNoBooks ? <MessageRow message="No books found." /> : null}
            {rows.map((book) => (
              <TableRow key={book.id} className="border-neutral-100 hover:bg-transparent">
                <TableCell className="px-0 py-1.5 text-xs whitespace-normal text-neutral-700">
                  {book.title}
                </TableCell>
                <TableCell className="py-1.5 pr-0 pl-3 text-right text-xs text-neutral-900 tabular-nums">
                  {book.stockQuantity.toLocaleString("en-US")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
