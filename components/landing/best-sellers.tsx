import Image from "next/image";
import { RevealSection } from "@/components/landing/reveal-section";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import {
  landingCard,
  orangeButton,
  SectionHeading,
  sectionPadding,
  StarRating,
} from "@/components/landing/catalog-shared";
import type { PublicBook } from "@/core/books/public-api";
import { publicBooksApi } from "@/infrastructure/books/http-public-books-api";
import { AnimatedMessage } from "@/components/feedback/animated-message";

const sectionSize = 8;

function naira(value: number) {
  const digits = Math.round(value).toString();
  return `₦${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

async function loadBestSellers() {
  try {
    const response = await publicBooksApi.list({ page: 1, size: 100 });
    const rows = response.data?.data;
    if (!response.success || !Array.isArray(rows)) {
      return { items: [] as PublicBook[], error: response.message || "Could not load books." };
    }
    const featured = rows.filter((book) => book.bestSeller);
    return { items: (featured.length > 0 ? featured : rows).slice(0, sectionSize), error: "" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load books.";
    return { items: [] as PublicBook[], error: message };
  }
}

export async function BestSellers() {
  const books = await loadBestSellers();

  return (
    <RevealSection className={`pt-20 pb-28 ${sectionPadding}`} aria-labelledby="best-sellers">
      <div className="w-full">
        <SectionHeading
          id="best-sellers"
          title="Best Seller Books"
          subtitle="Whats new? Browse latest titles in the new release category"
          href="/books"
        />
        <AnimatedMessage message={books.error} className="mb-4 text-sm text-danger" />
        {!books.error && books.items.length === 0 ? (
          <p className="text-sm text-[#8d939c]">No books to show yet.</p>
        ) : null}
        <div id="best-seller-list" className="landing-stagger grid items-stretch gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {books.items.map((book) => {
            const cover = book.coverImageUrls.find((url) => url.startsWith("https://"));
            return (
              <article
                key={book.id}
                className={`group flex h-full flex-col items-center gap-6 overflow-hidden bg-white p-5 text-center transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${landingCard}`}
              >
                <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[6px]">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={book.title}
                      fill
                      sizes="267px"
                      className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : null}
                </div>
                <div className="flex w-full flex-1 flex-col items-center">
                  <StarRating />
                  <h3 className="mt-2 line-clamp-2 w-full text-[20px] leading-[1.5] font-bold text-[#111111] sm:text-[24px]">
                    {book.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 w-full text-[12px] leading-[23px] text-black">
                    {book.shortDescription}
                  </p>
                  <p className="mt-auto flex items-baseline justify-center gap-2 pt-1">
                    <span className="font-serif text-[20px] font-bold text-brand">{naira(book.price)}</span>
                    <span className="text-[13.4px] text-[#666666]">$17.00 USD</span>
                  </p>
                  <AddToCartButton bookId={book.id} className={`mt-1 w-full ${orangeButton}`} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
