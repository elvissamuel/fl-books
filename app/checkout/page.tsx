import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { CheckoutScreen } from "@/components/checkout/checkout-screen";
import { StoreHeader } from "@/components/catalog/store-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { inter, ptSerif, spaceGrotesk } from "@/lib/public-font";

const pageFonts = `${inter.className} ${ptSerif.variable} ${spaceGrotesk.variable}`;

export const metadata: Metadata = {
  title: "Checkout",
};

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return (
    <QueryProvider>
      <CartProvider>
        <main className={`${pageFonts} min-h-dvh bg-white`}>
          <StoreHeader active={null} />
          <CheckoutScreen />
          <LandingFooter />
        </main>
      </CartProvider>
    </QueryProvider>
  );
}
