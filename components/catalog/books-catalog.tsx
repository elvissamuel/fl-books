import Image from "next/image";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { BooksFinder } from "@/components/catalog/books-finder";
import { CatalogPagination } from "@/components/catalog/catalog-pagination";
import { StoreHeader } from "@/components/catalog/store-header";
import { landingCard, orangeButton, sectionPadding, StarRating } from "@/components/landing/catalog-shared";
import type { BookCategory } from "@/core/book-categories/category";
import type { PublicBook } from "@/core/books/public-api";
import { AnimatedMessage } from "@/components/feedback/animated-message";

function naira(value: number) {
  const digits = Math.round(value).toString();
  return `₦${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function grouped(value: number) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function BooksCatalog({
  books,
  categories,
  page,
  pageSize,
  totalElements,
  totalPages,
  search,
  categoryId,
  error,
}: {
  books: PublicBook[];
  categories: BookCategory[];
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  search: string;
  categoryId: string;
  error: string;
}) {
  const selected = categories.find((category) => category.id === categoryId);
  const start = totalElements === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalElements);

  return (
    <div>
      <StoreHeader sticky />
      <section className="relative isolate h-[320px] overflow-hidden bg-[#101114] text-white lg:h-[450px]">
        <img
          src="/animo-ticker-loop-720p.gif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 text-center font-serif text-[64px] leading-none font-bold text-white lg:text-[100px]">
          Books
        </h1>
      </section>

      <div className={`relative z-10 -mt-14 lg:-mt-[133px] ${sectionPadding}`}>
        <div className="rounded-[20px] bg-white p-5 sm:p-8">
          <BooksFinder search={search} categoryId={categoryId} categories={categories} />
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#ebebeb] pt-8">
            <p className="text-[18px] leading-[26px] font-medium text-black sm:text-[24px]">
              {selected?.name ?? "All Books"}
            </p>
            <p className="text-[14px] text-black sm:text-[16px]">
              {totalElements === 0
                ? "0 results"
                : `${start}-${end} of ${grouped(totalElements)} results`}
            </p>
          </div>
        </div>

        <AnimatedMessage message={error} className="mt-6 text-sm text-danger" />
        {!error && books.length === 0 ? (
          <p className="mt-8 text-sm text-[#8d939c]">No books found.</p>
        ) : null}

        <div className="mt-[60px] grid items-stretch gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => {
            const cover = book.coverImageUrls.find((url) => url.startsWith("https://"));
            return (
              <article
                key={book.id}
                className={`group flex h-full flex-col items-center overflow-hidden bg-white p-[21px] text-center transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${landingCard}`}
              >
                <div className="relative aspect-[235/343] w-full max-w-[235px] shrink-0">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={book.title}
                      fill
                      sizes="280px"
                      className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : null}
                </div>
                <div className="mt-6 flex h-3.5 shrink-0 justify-center">
                  <StarRating />
                </div>
                <h2 className="mt-2 line-clamp-2 w-full text-[20px] leading-[1.5] font-bold text-[#111111] sm:text-[24px]">
                  {book.title}
                </h2>
                <p className="mt-1 line-clamp-2 min-h-[46px] w-full text-[12px] leading-[23px] text-black">
                  {book.shortDescription}
                </p>
                <div className="mt-auto w-full pt-1">
                  <p className="font-serif text-[20px] leading-[31px] font-bold text-brand">{naira(book.price)}</p>
                  <AddToCartButton bookId={book.id} className={`mt-1 w-full ${orangeButton}`} />
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 ? (
          <div className="mt-16">
            <CatalogPagination
              page={page}
              totalPages={totalPages}
              search={search}
              categoryId={categoryId}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
