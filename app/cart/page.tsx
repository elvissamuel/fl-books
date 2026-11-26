import type { Metadata } from "next";
import { CartScreen } from "@/components/cart/cart-screen";
import { CartProvider } from "@/components/cart/cart-provider";
import { StoreHeader } from "@/components/catalog/store-header";
import { BestSellers } from "@/components/landing/best-sellers";
import { catalogCanvas } from "@/components/landing/catalog-shared";
import { LandingFooter } from "@/components/landing/landing-footer";
import { inter, ptSerif, spaceGrotesk } from "@/lib/public-font";

const cartPageFonts = `${inter.className} ${ptSerif.variable} ${spaceGrotesk.variable}`;

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <CartProvider>
      <main className={`${cartPageFonts} min-h-dvh`} style={{ backgroundColor: catalogCanvas }}>
        <StoreHeader active={null} />
        <CartScreen />
        <BestSellers />
        <LandingFooter />
      </main>
    </CartProvider>
  );
}
