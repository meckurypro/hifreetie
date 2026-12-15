import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";
import { getPublicSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const s = await getPublicSettings();
  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="mb-10 text-4xl sm:text-5xl">Checkout</h1>
      <CheckoutClient deliveryFeeKobo={s.deliveryFeeKobo} ordersOpen={s.ordersOpen} />
    </div>
  );
}
