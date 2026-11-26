"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import type { BookCategory } from "@/core/book-categories/category";

export function BooksFinder({
  search,
  categoryId,
  categories,
}: {
  search: string;
  categoryId: string;
  categories: BookCategory[];
}) {
  const router = useRouter();
  const [term, setTerm] = useState(search);

  useEffect(() => {
    setTerm(search);
  }, [search]);

  useEffect(() => {
    const query = term.trim();
    if (query === search.trim()) return;

    const timer = window.setTimeout(() => {
      openCatalog(query, categoryId);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [term, search, categoryId]);

  function openCatalog(nextSearch: string, nextCategoryId: string) {
    const params = new URLSearchParams();
    const query = nextSearch.trim();
    if (query) params.set("search", query);
    if (nextCategoryId) params.set("categoryId", nextCategoryId);
    const href = params.size > 0 ? `/books?${params.toString()}` : "/books";
    router.push(href);
  }

  return (
    <form
      className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        openCatalog(String(data.get("search") ?? ""), categoryId);
      }}
    >
      <h2 className="font-serif text-[26px] leading-[1.5] font-bold text-[#111111] sm:text-[32px]">Find what you need</h2>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <label className="relative block">
          <span className="sr-only">Search books</span>
                    <input
            id="book-search"
            name="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search here..."
            className="h-[62px] w-full rounded-full border border-[#ebebeb] bg-[#f5f6fa] py-0 pr-16 pl-6 text-[14px] text-[#1c1f24] outline-none placeholder:text-[#666666] focus:border-brand focus:bg-white sm:w-[450px]"
          />
          <button
            type="submit"
            aria-label="Search books"
            className="absolute top-1/2 right-1.5 inline-flex size-[50px] -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white transition-colors duration-300 ease-out hover:bg-brand-hover"
          >
            <Search className="size-5" />
          </button>
        </label>
        <div className="relative">
          <label className="sr-only" htmlFor="book-category">
            Categories
          </label>
          <select
            id="book-category"
            value={categoryId}
            onChange={(event) => openCatalog(term, event.target.value)}
            className="h-[62px] w-full appearance-none rounded-full border border-[#ebebeb] bg-[#f5f6fa] pr-12 pl-6 text-[14px] text-[#666666] outline-none focus:border-brand sm:w-[200px]"
          >
            <option value="">Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-5 size-6 -translate-y-1/2 text-[#666666]" />
        </div>
      </div>
    </form>
  );
}
