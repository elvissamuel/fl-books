"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Minus,
  Plus,
  ShoppingCart,
  Store,
  Truck,
  X,
} from "lucide-react";
import { CartAuthMessage } from "@/components/cart/cart-auth-message";
import { useCart } from "@/components/cart/cart-provider";
import { AnimatedMessage } from "@/components/feedback/animated-message";
import { orangeButton, StarRating } from "@/components/landing/catalog-shared";
import type { PublicBook } from "@/core/books/public-api";
import { getPublicBook } from "@/infrastructure/books/public-books-actions";
import { cn } from "@/lib/utils";

type Fulfillment = "delivery" | "pickup";

function naira(value: number) {
  const digits = Math.round(value).toString();
  return `₦${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function coversOf(book: PublicBook) {
  return book.coverImageUrls.filter((url) => url.startsWith("https://"));
}

function weightLabel(grams: number) {
  if (grams >= 1000) {
    const kilos = grams / 1000;
    const text = Number.isInteger(kilos) ? String(kilos) : kilos.toFixed(1);
    return `${text} kg`;
  }
  return `${Math.round(grams)} g`;
}

const quantityButton =
  "inline-flex size-[43px] items-center justify-center rounded-[5px] transition-colors duration-200 ease-out disabled:opacity-40";

function SkeletonBlock({ className }: { className: string }) {
  return <div className={cn("animate-pulse rounded-[5px] bg-[#eceef2]", className)} />;
}

function BookPreviewSkeleton() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]" aria-hidden="true">
      <div>
        <div className="flex h-[340px] items-center justify-center rounded-[10px] bg-[#f5f6fa]">
          <SkeletonBlock className="h-[260px] w-[260px] rounded-[10px]" />
        </div>
        <div className="mt-3 flex gap-3">
          <SkeletonBlock className="size-[72px]" />
          <SkeletonBlock className="size-[72px]" />
          <SkeletonBlock className="size-[72px]" />
        </div>
      </div>
      <div className="pt-1">
        <SkeletonBlock className="h-4 w-24" />
        <SkeletonBlock className="mt-4 h-8 w-4/5" />
        <SkeletonBlock className="mt-2 h-8 w-1/2" />
        <SkeletonBlock className="mt-5 h-3.5 w-full" />
        <SkeletonBlock className="mt-2 h-3.5 w-full" />
        <SkeletonBlock className="mt-2 h-3.5 w-3/4" />
        <SkeletonBlock className="mt-5 h-7 w-28" />
        <div className="mt-5 flex gap-3">
          <SkeletonBlock className="h-[43px] w-[140px]" />
          <SkeletonBlock className="h-[43px] flex-1" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <SkeletonBlock className="h-14 rounded-[10px]" />
          <SkeletonBlock className="h-14 rounded-[10px]" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#ebebeb] pt-4">
          <SkeletonBlock className="h-9" />
          <SkeletonBlock className="h-9" />
          <SkeletonBlock className="h-9" />
          <SkeletonBlock className="h-9" />
        </div>
      </div>
    </div>
  );
}

function FulfillmentOption({
  selected,
  label,
  icon,
  onSelect,
}: {
  selected: boolean;
  label: string;
  icon: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "flex items-center gap-3 rounded-[10px] border px-3 py-3 text-left text-[14px] font-medium text-[#111111] transition-colors duration-200 ease-out",
        selected ? "border-[#fe7e48] bg-[#fff4ee]" : "border-[#ebebeb] bg-white hover:border-[#fe7e48]/50",
      )}
    >
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#fe7e48]/10 text-[#fe7e48]">
        {icon}
      </span>
      {label}
    </button>
  );
}

export function BookPreviewDialog({ bookId, onClose }: { bookId: string; onClose: () => void }) {
  const titleId = useId();
  const [book, setBook] = useState<PublicBook | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [adding, setAdding] = useState(false);
  const [cartMessage, setCartMessage] = useState("");
  const [cartError, setCartError] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setBook(null);
    setCartMessage("");
    setCartError(false);

    getPublicBook(bookId).then((result) => {
      if (cancelled) return;
      if (!result.ok) {
        setError(result.message);
        setLoading(false);
        return;
      }
      setBook(result.data);
      setImageIndex(0);
      setQuantity(1);
      setFulfillment(result.data.physicalDeliveryAvailable ? "delivery" : "pickup");
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [bookId]);

  const covers = book ? coversOf(book) : [];
  const cover = covers[imageIndex] ?? covers[0] ?? "";
  const stock = book?.stockQuantity ?? 0;
  const pickupCount = book?.pickupAllocations.filter((allocation) => allocation.enabled).length ?? 0;
  const description = book?.description.trim() || book?.shortDescription || "";
  const outOfStock = stock <= 0;
  const hasFulfillmentOptions = Boolean(book?.physicalDeliveryAvailable || book?.pickupAvailable);

  async function addToCart() {
    if (!book || outOfStock) return;
    setAdding(true);
    setCartMessage("");
    const result = await addItem(book.id, quantity);
    setAdding(false);
    setCartError(!result.ok);
    setCartMessage(result.ok ? "Added to cart" : result.message);
  }

  function showImage(next: number) {
    if (covers.length === 0) return;
    const wrapped = (next + covers.length) % covers.length;
    setImageIndex(wrapped);
  }

  function addToCartLabel() {
    if (outOfStock) return "Out of stock";
    if (adding) return "Adding...";
    return "Add to Cart";
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 animate-in bg-black/45 duration-300 fade-in-0"
        aria-label="Close book preview"
        onClick={onClose}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-busy={loading}
        className="relative flex max-h-[92vh] w-full max-w-[920px] animate-in flex-col overflow-hidden rounded-[20px] bg-white shadow-[4px_4px_60px_rgba(0,0,0,0.18)] duration-300 fade-in-0 zoom-in-95 slide-in-from-bottom-4 motion-reduce:animate-none"
      >
        <header className="flex items-center justify-between border-b border-[#ebebeb] px-6 py-4 sm:px-7">
          <h2 id={titleId} className="flex items-center gap-2.5 font-serif text-[24px] font-bold text-[#111111]">
            Book Preview
            {loading ? <LoaderCircle className="size-5 animate-spin text-[#fe7e48]" aria-label="Loading" /> : null}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#f5f6fa]"
          >
            <X className="size-5" strokeWidth={1.75} />
          </button>
        </header>

        <div className="overflow-y-auto px-6 py-6 sm:px-7">
          {loading ? <BookPreviewSkeleton /> : null}
          <AnimatedMessage message={error} className="py-16 text-center text-[14px] text-danger" />
          {book ? (
            <div className="grid animate-in items-start gap-6 duration-300 fade-in-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <div>
                <div className="relative flex h-[340px] items-center justify-center rounded-[10px] border border-[#ebebeb] bg-[#f5f6fa]">
                  {cover ? (
                    <div className="relative size-[280px]">
                      <Image
                        src={cover}
                        alt={book.title}
                        fill
                        sizes="280px"
                        className="rounded-[6px] object-contain"
                      />
                    </div>
                  ) : (
                    <p className="text-sm text-[#666666]">No cover image</p>
                  )}
                  {covers.length > 1 ? (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() => showImage(imageIndex - 1)}
                        className="absolute top-1/2 left-3 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#ebebeb] bg-white text-[#111111]"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() => showImage(imageIndex + 1)}
                        className="absolute top-1/2 right-3 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#ebebeb] bg-white text-[#111111]"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </>
                  ) : null}
                </div>
                {covers.length > 1 ? (
                  <div className="mt-3 flex gap-3 overflow-x-auto">
                    {covers.map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        aria-label={`Show image ${index + 1}`}
                        onClick={() => setImageIndex(index)}
                        className={cn(
                          "relative size-[72px] shrink-0 overflow-hidden rounded-[5px] bg-[#f5f6fa]",
                          index === imageIndex ? "ring-2 ring-[#fe7e48]" : "ring-1 ring-[#ebebeb]",
                        )}
                      >
                        <Image src={src} alt="" fill sizes="72px" className="object-contain" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="min-w-0 pt-1">
                <StarRating />
                <h3 className="mt-3 text-[26px] leading-[1.3] font-bold text-[#111111] sm:text-[28px]">{book.title}</h3>
                {book.bestSeller ? (
                  <p className="mt-2 inline-flex rounded-[5px] bg-[#fe7e48]/10 px-2 py-0.5 text-[12px] font-semibold text-[#fe7e48]">
                    Best seller
                  </p>
                ) : null}
                <p className="mt-3 text-[15px] leading-[1.6] text-[#111111]/80">{description}</p>
                <p className="mt-4 font-serif text-[24px] font-bold text-brand">{naira(book.price)}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                      className={cn(quantityButton, "bg-[#fe7e48]/10 text-[#fe7e48] hover:bg-[#fe7e48]/20")}
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-7 text-center text-[16px] font-semibold text-[#111111]">{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={stock > 0 && quantity >= stock}
                      onClick={() => setQuantity((current) => current + 1)}
                      className={cn(quantityButton, "bg-[#fe7e48] text-white hover:bg-[#ef6d36]")}
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    disabled={outOfStock || adding}
                    onClick={addToCart}
                    className={cn(orangeButton, "min-w-[180px] flex-1")}
                  >
                    {adding ? (
                      <LoaderCircle className="size-4 animate-spin" strokeWidth={2} />
                    ) : (
                      <ShoppingCart className="size-4" strokeWidth={1.75} />
                    )}
                    {addToCartLabel()}
                  </button>
                </div>
                <CartAuthMessage
                  message={cartMessage}
                  className={cn("mt-3 text-[13px]", cartError ? "text-danger" : "text-brand")}
                />

                {hasFulfillmentOptions ? (
                  <p className="mt-6 text-[14px] font-semibold text-[#111111]">Delivery & Pickup</p>
                ) : null}
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {book.physicalDeliveryAvailable ? (
                    <FulfillmentOption
                      selected={fulfillment === "delivery"}
                      label="Delivery"
                      icon={<Truck className="size-4" />}
                      onSelect={() => setFulfillment("delivery")}
                    />
                  ) : null}
                  {book.pickupAvailable ? (
                    <FulfillmentOption
                      selected={fulfillment === "pickup"}
                      label="Pick Up"
                      icon={<Store className="size-4" />}
                      onSelect={() => setFulfillment("pickup")}
                    />
                  ) : null}
                </div>
                {fulfillment === "pickup" && pickupCount > 0 ? (
                  <p className="mt-2 text-[12.5px] text-[#666666]">
                    Ready at {pickupCount} pickup {pickupCount === 1 ? "location" : "locations"}
                  </p>
                ) : null}

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-[10px] border border-[#ebebeb] bg-[#f5f6fa] p-4 text-[13px]">
                  <div>
                    <dt className="text-[#666666]">Author</dt>
                    <dd className="mt-0.5 font-semibold text-[#111111]">{book.authorName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666]">Category</dt>
                    <dd className="mt-0.5 font-semibold text-[#111111]">{book.category?.name || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666]">Weight</dt>
                    <dd className="mt-0.5 font-semibold text-[#111111]">{weightLabel(book.weightInGrams)}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666]">In stock</dt>
                    <dd className="mt-0.5 font-semibold text-[#111111]">
                      {stock > 0 ? `${stock} ${stock === 1 ? "copy" : "copies"}` : "Out of stock"}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
