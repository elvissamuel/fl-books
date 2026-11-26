import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { VerifyPaymentScreen } from "@/components/checkout/verify-payment-screen";
import { StoreHeader } from "@/components/catalog/store-header";
import { inter, ptSerif, spaceGrotesk } from "@/lib/public-font";

const pageFonts = `${inter.className} ${ptSerif.variable} ${spaceGrotesk.variable}`;

export const metadata: Metadata = {
  title: "Verify Payment",
};

export const dynamic = "force-dynamic";

export default function VerifyPaymentPage() {
  return (
    <CartProvider>
      <main className={`${pageFonts} min-h-dvh bg-white`}>
        <StoreHeader active={null} />
        <VerifyPaymentScreen />
      </main>
    </CartProvider>
  );
}
