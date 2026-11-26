"use client";

import { useState } from "react";
import Image from "next/image";
import { BookPreviewDialog } from "@/components/landing/book-preview-dialog";
import { bleedToSectionEdge, orangeButton, StarRating } from "@/components/landing/catalog-shared";
import type { PublicBook } from "@/core/books/public-api";

const scrollRowCard =
  "rounded-[10px] border border-[#ebebeb] shadow-[4px_4px_30px_0_rgba(0,0,0,0.06)]";

function naira(value: number) {
  const digits = Math.round(value).toString();
  return `₦${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function coverSrc(urls: string[]) {
  return urls.find((url) => url.startsWith("https://")) ?? "";
}

export function NewReleaseRow({ books }: { books: PublicBook[] }) {
  const [bookId, setBookId] = useState<string | null>(null);

  return (
    <>
      <div
        id="new-releases-list"
        className={`-my-10 overflow-x-auto py-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${bleedToSectionEdge}`}
      >
        <div className="landing-stagger flex gap-6">
          {books.map((book) => {
            const cover = coverSrc(book.coverImageUrls);
            return (
              <article
                key={book.id}
                className={`group flex w-[min(88vw,575px)] shrink-0 flex-row items-center gap-5 bg-white p-5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${scrollRowCard}`}
              >
                <div className="relative size-[120px] shrink-0 overflow-hidden rounded-[6px] sm:size-[240px]">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={book.title}
                      fill
                      sizes="240px"
                      className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <StarRating />
                  <h3 className="mt-2 line-clamp-2 text-[20px] leading-[1.5] font-bold text-[#111111] sm:text-[24px]">
                    {book.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-[1.5] font-medium text-[#111111]/80 sm:text-[20px]">
                    {book.shortDescription}
                  </p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-serif text-[20px] font-bold text-brand">{naira(book.price)}</span>
                    <span className="text-[13.4px] whitespace-nowrap text-[#666666]">$17.00 USD</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookId(book.id)}
                    className={`mt-4 w-[161px] ${orangeButton}`}
                  >
                    Preview
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {bookId ? <BookPreviewDialog bookId={bookId} onClose={() => setBookId(null)} /> : null}
    </>
  );
}
